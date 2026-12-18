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

// Helpers
func hexColor(_ hex: UInt32, alpha: CGFloat = 1.0) -> CGColor {
    let r = CGFloat((hex >> 16) & 0xFF) / 255.0
    let g = CGFloat((hex >> 8) & 0xFF) / 255.0
    let b = CGFloat(hex & 0xFF) / 255.0
    return CGColor(red: r, green: g, blue: b, alpha: alpha)
}

func hexNSColor(_ hex: UInt32, alpha: CGFloat = 1.0) -> NSColor {
    let r = CGFloat((hex >> 16) & 0xFF) / 255.0
    let g = CGFloat((hex >> 8) & 0xFF) / 255.0
    let b = CGFloat(hex & 0xFF) / 255.0
    return NSColor(calibratedRed: r, green: g, blue: b, alpha: alpha)
}

func loadImage(_ path: String) -> CGImage? {
    guard let data = try? Data(contentsOf: URL(fileURLWithPath: path)),
          let rep = NSBitmapImageRep(data: data) else {
        print("Could not load", path)
        return nil
    }
    return rep.cgImage
}

// Draw card base with rounded corners, background and border
func drawCard(in ctx: CGContext, rect: CGRect, radius: CGFloat = 26, bg: CGColor, borderColor: CGColor = hexColor(0xffffff, alpha: 0.08)) {
    let path = CGPath(roundedRect: rect, cornerWidth: radius, cornerHeight: radius, transform: nil)
    ctx.addPath(path)
    ctx.setFillColor(bg)
    ctx.fillPath()
    
    ctx.addPath(path)
    ctx.setStrokeColor(borderColor)
    ctx.setLineWidth(1.5)
    ctx.strokePath()
}

// Render background of board
ctx.setFillColor(hexColor(0x111114))
ctx.fill(CGRect(x: 0, y: 0, width: W, height: H))

// Subtle ambient aura glows on the board
if let g1 = CGGradient(colorsSpace: colorSpace, colors: [hexColor(0x321f52, alpha: 0.28), hexColor(0x111114, alpha: 0.0)] as CFArray, locations: [0.0, 1.0]) {
    ctx.drawRadialGradient(g1, startCenter: CGPoint(x: 480, y: 320), startRadius: 40, endCenter: CGPoint(x: 480, y: 320), endRadius: 900, options: [])
}
if let g2 = CGGradient(colorsSpace: colorSpace, colors: [hexColor(0x1e2754, alpha: 0.25), hexColor(0x111114, alpha: 0.0)] as CFArray, locations: [0.0, 1.0]) {
    ctx.drawRadialGradient(g2, startCenter: CGPoint(x: 1500, y: 1100), startRadius: 40, endCenter: CGPoint(x: 1500, y: 1100), endRadius: 850, options: [])
}

// Helper for drawing text in flipped context (AppKit string drawing uses flipped coordinates)
func drawText(_ str: String, at point: CGPoint, font: NSFont, color: NSColor, tracking: CGFloat = 0) {
    let style = NSMutableParagraphStyle()
    let attrs: [NSAttributedString.Key: Any] = [
        .font: font,
        .foregroundColor: color,
        .kern: tracking,
        .paragraphStyle: style
    ]
    let nsStr = NSAttributedString(string: str, attributes: attrs)
    
    ctx.saveGState()
    // Create text image representation in an NSGraphicsContext
    let size = nsStr.size()
    let textRect = CGRect(origin: point, size: size)
    
    // Draw using NSGraphicsContext
    let nsgc = NSGraphicsContext(cgContext: ctx, flipped: false)
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = nsgc
    nsStr.draw(at: point)
    NSGraphicsContext.restoreGraphicsState()
    ctx.restoreGState()
}

print("Base setup ready")
