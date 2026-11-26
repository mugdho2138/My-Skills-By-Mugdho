// slop-example fixture for scan_tells.py: a typical generated SwiftUI screen. Expect exit 1.
import SwiftUI

struct HomeView: View {
    var body: some View {
        VStack {
            Text("Hi, I'm your AI-powered assistant ✨")
            Text("Trusted by 10,000+ teams")
            RoundedRectangle(cornerRadius: 24)
                .fill(LinearGradient(colors: [.purple, .indigo], startPoint: .top, endPoint: .bottom))
                .shadow(color: .purple.opacity(0.5), radius: 40)
                .background(.ultraThinMaterial)
        }
        .animation(.spring(response: 0.4, dampingFraction: 0.3), value: 1)
    }
}
