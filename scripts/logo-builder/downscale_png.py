"""Shrink a PNG by an integer factor with a box filter. Standard library only.

Used by shot.sh for small outputs (favicons): Edge renders at k x size, this
averages each k x k block (alpha-weighted) into one pixel.

Usage: python downscale_png.py <in.png> <out.png> <factor>
"""
import struct
import sys
import zlib


def read_png(path):
    with open(path, "rb") as f:
        data = f.read()
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError("not a PNG file")
    pos, idat = 8, b""
    width = height = channels = None
    while pos < len(data):
        length, ctype = struct.unpack(">I4s", data[pos:pos + 8])
        body = data[pos + 8:pos + 8 + length]
        if ctype == b"IHDR":
            width, height, depth, color, _, _, interlace = struct.unpack(">IIBBBBB", body)
            if depth != 8 or interlace or color not in (2, 6):
                raise ValueError("only 8-bit non-interlaced RGB/RGBA PNGs are supported")
            channels = 4 if color == 6 else 3
        elif ctype == b"IDAT":
            idat += body
        elif ctype == b"IEND":
            break
        pos += 12 + length

    raw = zlib.decompress(idat)
    stride = width * channels
    rows, prev, i = [], bytearray(stride), 0
    for _ in range(height):
        ftype = raw[i]
        line = bytearray(raw[i + 1:i + 1 + stride])
        i += 1 + stride
        for x in range(stride):
            a = line[x - channels] if x >= channels else 0
            b = prev[x]
            c = prev[x - channels] if x >= channels else 0
            if ftype == 1:
                line[x] = (line[x] + a) & 255
            elif ftype == 2:
                line[x] = (line[x] + b) & 255
            elif ftype == 3:
                line[x] = (line[x] + ((a + b) >> 1)) & 255
            elif ftype == 4:
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                pred = a if pa <= pb and pa <= pc else (b if pb <= pc else c)
                line[x] = (line[x] + pred) & 255
        rows.append(line)
        prev = line
    return width, height, channels, rows


def write_png(path, width, height, rows):
    raw = b"".join(b"\x00" + bytes(r) for r in rows)

    def chunk(ctype, body):
        return struct.pack(">I", len(body)) + ctype + body + struct.pack(">I", zlib.crc32(ctype + body))

    ihdr = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    with open(path, "wb") as f:
        f.write(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr)
                + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b""))


def main():
    if len(sys.argv) != 4:
        print(__doc__)
        sys.exit(1)
    src, dst, k = sys.argv[1], sys.argv[2], int(sys.argv[3])
    width, height, ch, rows = read_png(src)
    out_w, out_h, n = width // k, height // k, k * k
    out_rows = []
    for oy in range(out_h):
        line = bytearray()
        for ox in range(out_w):
            r = g = b = a = 0
            for y in range(oy * k, oy * k + k):
                row = rows[y]
                for x in range(ox * k, ox * k + k):
                    p = x * ch
                    al = row[p + 3] if ch == 4 else 255
                    r += row[p] * al
                    g += row[p + 1] * al
                    b += row[p + 2] * al
                    a += al
            if a:
                line += bytes((round(r / a), round(g / a), round(b / a), round(a / n)))
            else:
                line += b"\x00\x00\x00\x00"
        out_rows.append(line)
    write_png(dst, out_w, out_h, out_rows)
    print(f"OK {dst} ({out_w}x{out_h})")


if __name__ == "__main__":
    main()
