"""Pack PNG files into one favicon.ico (PNG-embedded entries). Standard library only.

Usage: python make_ico.py <out.ico> <in-16.png> <in-32.png> [<in-48.png> ...]
"""
import struct
import sys


def png_size(data):
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError("not a PNG file")
    width, height = struct.unpack(">II", data[16:24])
    return width, height


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    out, inputs = sys.argv[1], sys.argv[2:]
    images = []
    for path in inputs:
        with open(path, "rb") as f:
            data = f.read()
        w, h = png_size(data)
        if w > 256 or h > 256:
            raise ValueError(f"{path}: {w}x{h} is larger than 256px")
        images.append((w, h, data))

    header = struct.pack("<HHH", 0, 1, len(images))
    offset = 6 + 16 * len(images)
    entries, blobs = b"", b""
    for w, h, data in images:
        entries += struct.pack("<BBBBHHII", w % 256, h % 256, 0, 0, 1, 32, len(data), offset)
        blobs += data
        offset += len(data)

    with open(out, "wb") as f:
        f.write(header + entries + blobs)
    print(f"OK {out} ({', '.join(f'{w}x{h}' for w, h, _ in images)})")


if __name__ == "__main__":
    main()
