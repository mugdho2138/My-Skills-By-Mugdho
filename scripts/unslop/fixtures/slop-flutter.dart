// slop-example fixture for scan_tells.py: a typical generated Flutter screen. Expect exit 1.
import 'package:flutter/material.dart';

class HomeScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: BoxDecoration(
          gradient: LinearGradient(colors: [Colors.deepPurple, Colors.indigo]),
          boxShadow: [BoxShadow(color: Color(0x667C3AED), blurRadius: 40)],
        ),
        child: Column(children: [
          Text('Welcome back, Alex 👋', style: TextStyle(fontFamily: 'Space Grotesk')),
          Text('Unlock seamless, AI-powered finance'),
          BackdropFilter(filter: ImageFilter.blur(sigmaX: 12, sigmaY: 12), child: Card()),
          AnimatedContainer(duration: Duration(milliseconds: 600), curve: Curves.bounceOut),
        ]),
      ),
    );
  }
}

// fixture line for CP18/CP19 in native strings
const kBlurb = Text('A vibrant hub that serves as your pivotal workspace');
