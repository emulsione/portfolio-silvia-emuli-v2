import AppKit

let W: CGFloat = 2560
let H: CGFloat = 1440

let colorSpace = CGColorSpaceCreateDeviceRGB()
let bitmapInfo = CGImageAlphaInfo.premultipliedLast.rawValue
guard let ctx = CGContext(
    data: nil,
    width: Int(W),
    height: Int(H),
    bitsPerComponent: 8,
    bytesPerRow: 0,
    space: colorSpace,
    bitmapInfo: bitmapInfo
) else {
    print("Failed to create context")
    exit(1)
}

// macOS coordinate system has (0,0) at bottom-left, flip to top-left for intuitive layout
ctx.translateBy(x: 0, y: H)
ctx.scaleBy(x: 1, y: -1)

// Helper: Hex color
func hexColor(_ hex: UInt32, alpha: CGFloat = 1.0) -> CGColor {
    let r = CGFloat((hex >> 16) & 0xFF) / 255.0
    let g = CGFloat((hex >> 8) & 0xFF) / 255.0
    let b = CGFloat(hex & 0xFF) / 255.0
    return CGColor(red: r, green: g, blue: b, alpha: alpha)
}

// Background
ctx.setFillColor(hexColor(0x131316))
ctx.fill(CGRect(x: 0, y: 0, width: W, height: H))

// Subtle background radial glow
if let radialGrad = CGGradient(
    colorsSpace: colorSpace,
    colors: [hexColor(0x281a3d, alpha: 0.35), hexColor(0x131316, alpha: 0.0)] as CFArray,
    locations: [0.0, 1.0]
) {
    ctx.drawRadialGradient(radialGrad, startCenter: CGPoint(x: 400, y: 300), startRadius: 50, endCenter: CGPoint(x: 400, y: 300), endRadius: 800, options: [])
}

print("Base background rendered successfully")
