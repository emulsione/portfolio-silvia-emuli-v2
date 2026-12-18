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

// macOS coordinate system (bottom-left = 0,0)
// To draw from top-left, yTop is converted: yCG = H - yTop - h
func flipY(_ yTop: CGFloat, _ h: CGFloat) -> CGFloat {
    return H - yTop - h
}

func drawCard(rectTop: CGRect, radius: CGFloat = 24, bg: CGColor, borderColor: CGColor = hexColor(0xffffff, alpha: 0.08)) {
    let cgRect = CGRect(x: rectTop.origin.x, y: flipY(rectTop.origin.y, rectTop.size.height), width: rectTop.size.width, height: rectTop.size.height)
    let path = CGPath(roundedRect: cgRect, cornerWidth: radius, cornerHeight: radius, transform: nil)
    ctx.saveGState()
    ctx.addPath(path)
    ctx.setFillColor(bg)
    ctx.fillPath()
    
    ctx.addPath(path)
    ctx.setStrokeColor(borderColor)
    ctx.setLineWidth(1.5)
    ctx.strokePath()
    ctx.restoreGState()
}

func drawTextTop(_ str: String, x: CGFloat, y: CGFloat, font: NSFont, color: NSColor, tracking: CGFloat = 0) {
    let style = NSMutableParagraphStyle()
    let attrs: [NSAttributedString.Key: Any] = [
        .font: font,
        .foregroundColor: color,
        .kern: tracking,
        .paragraphStyle: style
    ]
    let nsStr = NSAttributedString(string: str, attributes: attrs)
    let size = nsStr.size()
    let point = CGPoint(x: x, y: flipY(y, size.height))
    
    let nsgc = NSGraphicsContext(cgContext: ctx, flipped: false)
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = nsgc
    nsStr.draw(at: point)
    NSGraphicsContext.restoreGraphicsState()
}

func drawImageTop(_ img: CGImage, rectTop: CGRect, radius: CGFloat = 0) {
    let cgRect = CGRect(x: rectTop.origin.x, y: flipY(rectTop.origin.y, rectTop.size.height), width: rectTop.size.width, height: rectTop.size.height)
    ctx.saveGState()
    if radius > 0 {
        let path = CGPath(roundedRect: cgRect, cornerWidth: radius, cornerHeight: radius, transform: nil)
        ctx.addPath(path)
        ctx.clip()
    }
    ctx.draw(img, in: cgRect)
    ctx.restoreGState()
}

// -------------------------------------------------------------
// 1. BOARD BACKGROUND
// -------------------------------------------------------------
ctx.setFillColor(hexColor(0x111114))
ctx.fill(CGRect(x: 0, y: 0, width: W, height: H))

// Subtle board ambient lights
if let g1 = CGGradient(colorsSpace: colorSpace, colors: [hexColor(0x351f50, alpha: 0.32), hexColor(0x111114, alpha: 0.0)] as CFArray, locations: [0.0, 1.0]) {
    ctx.drawRadialGradient(g1, startCenter: CGPoint(x: 480, y: H - 300), startRadius: 40, endCenter: CGPoint(x: 480, y: H - 300), endRadius: 850, options: [])
}
if let g2 = CGGradient(colorsSpace: colorSpace, colors: [hexColor(0x192248, alpha: 0.28), hexColor(0x111114, alpha: 0.0)] as CFArray, locations: [0.0, 1.0]) {
    ctx.drawRadialGradient(g2, startCenter: CGPoint(x: 1550, y: H - 1100), startRadius: 40, endCenter: CGPoint(x: 1550, y: H - 1100), endRadius: 800, options: [])
}

// -------------------------------------------------------------
// 2. CARD 1: HERO LOGO & IDENTITY (Top-Left: 980 x 570)
// -------------------------------------------------------------
let card1Rect = CGRect(x: 48, y: 48, width: 980, height: 570)
drawCard(rectTop: card1Rect, radius: 28, bg: hexColor(0x171520), borderColor: hexColor(0xffffff, alpha: 0.12))

// Hero card inner subtle atmospheric gradient
let c1CG = CGRect(x: card1Rect.origin.x, y: flipY(card1Rect.origin.y, card1Rect.size.height), width: card1Rect.size.width, height: card1Rect.size.height)
ctx.saveGState()
ctx.addPath(CGPath(roundedRect: c1CG, cornerWidth: 28, cornerHeight: 28, transform: nil))
ctx.clip()
if let heroG = CGGradient(colorsSpace: colorSpace, colors: [hexColor(0x2d1b46, alpha: 0.6), hexColor(0x171520, alpha: 0.0)] as CFArray, locations: [0.0, 1.0]) {
    ctx.drawRadialGradient(heroG, startCenter: CGPoint(x: 340, y: H - 280), startRadius: 20, endCenter: CGPoint(x: 340, y: H - 280), endRadius: 550, options: [])
}
ctx.restoreGState()

// Card 1 Labels
drawTextTop("01 / BRAND IDENTITY FRAMEWORK", x: 88, y: 88, font: NSFont.monospacedSystemFont(ofSize: 15, weight: .bold), color: hexNSColor(0xD777D9), tracking: 1.5)
drawTextTop("POLITECNICO DI MILANO · MASTER THESIS", x: 620, y: 88, font: NSFont.monospacedSystemFont(ofSize: 13, weight: .medium), color: hexNSColor(0x888899), tracking: 1.0)

// Logo Mark (pdf3_hq.png) + "mia" wordmark
if let logoImg = loadImage("/Users/silviaemuli/.gemini/antigravity/scratch/portfolio/assets/mia/pdf3_hq.png") {
    // 1019x1208 aspect ratio ~0.844
    let markW: CGFloat = 195
    let markH: CGFloat = 195 / (1019.0 / 1208.0) // ~231
    drawImageTop(logoImg, rectTop: CGRect(x: 88, y: 160, width: markW, height: markH))
}

// Custom geometric wordmark "mia"
drawTextTop("mia", x: 330, y: 165, font: NSFont.systemFont(ofSize: 172, weight: .black), color: hexNSColor(0xffffff), tracking: -4.0)

// Baseline line
let pathLine = CGMutablePath()
pathLine.move(to: CGPoint(x: 88, y: flipY(435, 1)))
pathLine.addLine(to: CGPoint(x: 980, y: flipY(435, 1)))
ctx.saveGState()
ctx.setStrokeColor(hexColor(0xffffff, alpha: 0.1))
ctx.setLineWidth(1)
ctx.addPath(pathLine)
ctx.strokePath()
ctx.restoreGState()

// Bottom tag and descriptor
drawTextTop("DYNAMIC COLOR LOGIC FOR PERCEIVED SECURITY", x: 88, y: 462, font: NSFont.systemFont(ofSize: 22, weight: .bold), color: hexNSColor(0xffffff), tracking: 0.5)
drawTextTop("Integrated multi-modal suburban service architecture connecting people, micromobility, and verified travel escort.", x: 88, y: 504, font: NSFont.systemFont(ofSize: 16, weight: .regular), color: hexNSColor(0x9a9aa8))

// -------------------------------------------------------------
// 3. CARD 2: MOBILE TOUCHPOINT / APP IN IPHONE (Bottom-Left: 520 x 750)
// -------------------------------------------------------------
let card2Rect = CGRect(x: 48, y: 642, width: 520, height: 750)
drawCard(rectTop: card2Rect, radius: 28, bg: hexColor(0x19191d))

drawTextTop("02 / MOBILE TOUCHPOINT", x: 84, y: 678, font: NSFont.monospacedSystemFont(ofSize: 14, weight: .bold), color: hexNSColor(0x4E4BBF), tracking: 1.5)
drawTextTop("LIVE ESCORT & CARPOOLING", x: 84, y: 708, font: NSFont.systemFont(ofSize: 20, weight: .bold), color: hexNSColor(0xffffff))

// iPhone Device Mockup Frame inside Card 2
let phoneW: CGFloat = 360
let phoneH: CGFloat = 590
let phoneX: CGFloat = 48 + (520 - phoneW) / 2
let phoneY: CGFloat = 760

// Phone Bezel
let phoneCg = CGRect(x: phoneX, y: flipY(phoneY, phoneH), width: phoneW, height: phoneH)
let phonePath = CGPath(roundedRect: phoneCg, cornerWidth: 46, cornerHeight: 46, transform: nil)
ctx.saveGState()
ctx.addPath(phonePath)
ctx.setFillColor(hexColor(0x27272c))
ctx.fillPath()
ctx.addPath(phonePath)
ctx.setStrokeColor(hexColor(0x44444c, alpha: 0.8))
ctx.setLineWidth(4)
ctx.strokePath()
ctx.restoreGState()

// Phone Screen (inner UI: frame_1.png)
if let screenImg = loadImage("/Users/silviaemuli/.gemini/antigravity/scratch/portfolio/assets/mia/frame_1.png") {
    let screenW = phoneW - 16
    let screenH = phoneH - 16
    let screenX = phoneX + 8
    let screenY = phoneY + 8
    drawImageTop(screenImg, rectTop: CGRect(x: screenX, y: screenY, width: screenW, height: screenH), radius: 38)
}

// -------------------------------------------------------------
// 4. CARD 3A: APP ICON SQUIRCLE (x: 592, y: 642, w: 436, h: 362)
// -------------------------------------------------------------
let card3aRect = CGRect(x: 592, y: 642, width: 436, height: 362)
drawCard(rectTop: card3aRect, radius: 28, bg: hexColor(0x19191d))

drawTextTop("03 / APP EMBLEM", x: 624, y: 678, font: NSFont.monospacedSystemFont(ofSize: 14, weight: .bold), color: hexNSColor(0xF2BC57), tracking: 1.5)

// iOS Squircle Icon in Center
let iconSize: CGFloat = 190
let iconX = 592 + (436 - iconSize) / 2
let iconY: CGFloat = 724
let iconCg = CGRect(x: iconX, y: flipY(iconY, iconSize), width: iconSize, height: iconSize)
let iconPath = CGPath(roundedRect: iconCg, cornerWidth: 44, cornerHeight: 44, transform: nil)

ctx.saveGState()
ctx.addPath(iconPath)
ctx.setFillColor(hexColor(0x141418))
ctx.fillPath()
ctx.addPath(iconPath)
ctx.setStrokeColor(hexColor(0xffffff, alpha: 0.16))
ctx.setLineWidth(2)
ctx.strokePath()

// Icon logo mark inside
if let markImg = loadImage("/Users/silviaemuli/.gemini/antigravity/scratch/portfolio/assets/mia/pdf3_hq.png") {
    let imW: CGFloat = 100
    let imH: CGFloat = 100 / (1019.0 / 1208.0) // ~118
    let imX = iconX + (iconSize - imW) / 2
    let imY = iconY + (iconSize - imH) / 2
    drawImageTop(markImg, rectTop: CGRect(x: imX, y: imY, width: imW, height: imH))
}

// Notification Dot (Red #F23D3D)
let dotSize: CGFloat = 38
let dotX = iconX + iconSize - 20
let dotY = iconY - 8
let dotCg = CGRect(x: dotX, y: flipY(dotY, dotSize), width: dotSize, height: dotSize)
ctx.setFillColor(hexColor(0xF23D3D))
ctx.fillEllipse(in: dotCg)
drawTextTop("4", x: dotX + 13, y: dotY + 9, font: NSFont.systemFont(ofSize: 17, weight: .bold), color: hexNSColor(0xffffff))
ctx.restoreGState()

drawTextTop("MIA COMPANION · iOS APPLICATION ICON", x: 624, y: 955, font: NSFont.monospacedSystemFont(ofSize: 11, weight: .semibold), color: hexNSColor(0x7e7e8e), tracking: 0.5)

// -------------------------------------------------------------
// 5. CARD 3B: TYPOGRAPHY TOKENS (x: 592, y: 1028, w: 436, h: 364)
// -------------------------------------------------------------
let card3bRect = CGRect(x: 592, y: 1028, width: 436, height: 364)
drawCard(rectTop: card3bRect, radius: 28, bg: hexColor(0x19191d))

drawTextTop("04 / TYPOGRAPHY TOKENS", x: 624, y: 1060, font: NSFont.monospacedSystemFont(ofSize: 14, weight: .bold), color: hexNSColor(0xD777D9), tracking: 1.5)
drawTextTop("AaBb", x: 624, y: 1100, font: NSFont.systemFont(ofSize: 68, weight: .heavy), color: hexNSColor(0xffffff), tracking: -1.0)
drawTextTop("Aa", x: 840, y: 1100, font: NSFont.systemFont(ofSize: 68, weight: .heavy), color: hexNSColor(0xD777D9), tracking: -1.0)

drawTextTop("PRIMARY: PLUS JAKARTA SANS / BOLD", x: 624, y: 1205, font: NSFont.monospacedSystemFont(ofSize: 12, weight: .bold), color: hexNSColor(0xffffff), tracking: 0.8)
drawTextTop("SECONDARY: IBM PLEX MONO / METADATA", x: 624, y: 1230, font: NSFont.monospacedSystemFont(ofSize: 12, weight: .medium), color: hexNSColor(0x888899), tracking: 0.8)

drawTextTop("A B C D E F G H I J K L M N O P Q R S T U V W X Y Z", x: 624, y: 1275, font: NSFont.systemFont(ofSize: 13, weight: .semibold), color: hexNSColor(0x9a9aa8), tracking: 1.0)
drawTextTop("a b c d e f g h i j k l m n o p q r s t u v w x y z", x: 624, y: 1300, font: NSFont.systemFont(ofSize: 13, weight: .regular), color: hexNSColor(0x777786), tracking: 1.0)
drawTextTop("0 1 2 3 4 5 6 7 8 9 · ! @ # $ % & *", x: 624, y: 1328, font: NSFont.monospacedSystemFont(ofSize: 13, weight: .bold), color: hexNSColor(0xD777D9), tracking: 1.5)

// -------------------------------------------------------------
// 6. CARD 4: MODULAR LETTERFORM ANATOMY (Center-Top: 830 x 480)
// -------------------------------------------------------------
let card4Rect = CGRect(x: 1052, y: 48, width: 830, height: 480)
drawCard(rectTop: card4Rect, radius: 28, bg: hexColor(0x19191d))

drawTextTop("05 / MODULAR LETTERFORM ANATOMY", x: 1088, y: 88, font: NSFont.monospacedSystemFont(ofSize: 14, weight: .bold), color: hexNSColor(0xF2BC57), tracking: 1.5)
drawTextTop("Geometric arch, focal axis & circular path derived from urban transport symbols.", x: 1088, y: 118, font: NSFont.systemFont(ofSize: 16, weight: .regular), color: hexNSColor(0x9a9aa8))

// Draw 3 letterforms side by side on inverted white badges
let letterW: CGFloat = 220
let letterH: CGFloat = 280
let letterY: CGFloat = 160
let letterGap: CGFloat = 25
let letterStartX: CGFloat = 1088

let letterFiles = ["letter_m.png", "letter_i.png", "letter_a.png"]
let letterLabels = ["m · FOUNDATION", "i · COMMUNITY", "a · JOURNEY"]

for i in 0..<3 {
    let lx = letterStartX + CGFloat(i) * (letterW + letterGap)
    
    // Clean background tile for letter
    let lRect = CGRect(x: lx, y: flipY(letterY, letterH), width: letterW, height: letterH)
    ctx.saveGState()
    ctx.addPath(CGPath(roundedRect: lRect, cornerWidth: 18, cornerHeight: 18, transform: nil))
    ctx.setFillColor(hexColor(0xffffff, alpha: 0.98))
    ctx.fillPath()
    
    // Draw letter
    if let lImg = loadImage("/Users/silviaemuli/.gemini/antigravity/scratch/portfolio/assets/mia/" + letterFiles[i]) {
        // letter image is 928x1236 (ratio ~0.75)
        let imgW: CGFloat = 140
        let imgH: CGFloat = 140 / (928.0 / 1236.0) // ~186
        let ix = lx + (letterW - imgW) / 2
        let iy = letterY + (letterH - imgH) / 2 - 10
        drawImageTop(lImg, rectTop: CGRect(x: ix, y: iy, width: imgW, height: imgH))
    }
    ctx.restoreGState()
    
    // Subtitle under each letter
    drawTextTop(letterLabels[i], x: lx + 20, y: letterY + letterH + 16, font: NSFont.monospacedSystemFont(ofSize: 13, weight: .bold), color: hexNSColor(0xffffff), tracking: 0.8)
}

// -------------------------------------------------------------
// 7. CARD 5: DYNAMIC WAYFINDING & GRAPHIC SYSTEM (Center-Bottom: 830 x 840)
// -------------------------------------------------------------
let card5Rect = CGRect(x: 1052, y: 552, width: 830, height: 840)
drawCard(rectTop: card5Rect, radius: 28, bg: hexColor(0x19191d))

drawTextTop("06 / SPATIAL WAYFINDING & DIRECTIONAL SYSTEM", x: 1088, y: 588, font: NSFont.monospacedSystemFont(ofSize: 14, weight: .bold), color: hexNSColor(0xD777D9), tracking: 1.5)
drawTextTop("Wayfinding vector syntax: diagonal guidance, verified escort dot, and physical signage.", x: 1088, y: 618, font: NSFont.systemFont(ofSize: 16, weight: .regular), color: hexNSColor(0x9a9aa8))

// Embed graphic system poster (pdf2.png)
if let posterImg = loadImage("/Users/silviaemuli/.gemini/antigravity/scratch/portfolio/assets/mia/pdf2.png") {
    // pdf2.png is 1460x2128 (ratio ~0.686)
    let pW: CGFloat = 754
    let pH: CGFloat = 660
    let pX: CGFloat = 1088
    let pY: CGFloat = 660
    drawImageTop(posterImg, rectTop: CGRect(x: pX, y: pY, width: pW, height: pH), radius: 20)
    
    // Border around poster
    let pCg = CGRect(x: pX, y: flipY(pY, pH), width: pW, height: pH)
    ctx.saveGState()
    ctx.addPath(CGPath(roundedRect: pCg, cornerWidth: 20, cornerHeight: 20, transform: nil))
    ctx.setStrokeColor(hexColor(0xffffff, alpha: 0.14))
    ctx.setLineWidth(2)
    ctx.strokePath()
    ctx.restoreGState()
}

// -------------------------------------------------------------
// 8. CARD 6: COLOR PALETTE & SECURITY TOKENS (Right Column: 606 x 1344)
// -------------------------------------------------------------
let card6Rect = CGRect(x: 1906, y: 48, width: 606, height: 1344)
drawCard(rectTop: card6Rect, radius: 28, bg: hexColor(0x17171a))

drawTextTop("07 / COLOR SYSTEM & TOKENS", x: 1944, y: 88, font: NSFont.monospacedSystemFont(ofSize: 15, weight: .bold), color: hexNSColor(0x4E4BBF), tracking: 1.5)
drawTextTop("DYNAMIC SECURITY CODING", x: 1944, y: 118, font: NSFont.systemFont(ofSize: 22, weight: .bold), color: hexNSColor(0xffffff))
drawTextTop("High-contrast multi-layer chromatic palette designed for intuitive perception of safety, travel states, and suburban night visibility.", x: 1944, y: 154, font: NSFont.systemFont(ofSize: 15, weight: .regular), color: hexNSColor(0x8f8f9e))

// 6 Exact Palette Pills
struct Swatch {
    let hexVal: UInt32
    let hexStr: String
    let name: String
    let role: String
    let darkText: Bool
}

let swatches: [Swatch] = [
    Swatch(hexVal: 0xF23D3D, hexStr: "#F23D3D", name: "SIGNAL CORAL", role: "Critical Alert & SOS Routing", darkText: false),
    Swatch(hexVal: 0xF2BC57, hexStr: "#F2BC57", name: "METRO AMBER", role: "Active Transit & Micro-mobility", darkText: true),
    Swatch(hexVal: 0x4E4BBF, hexStr: "#4E4BBF", name: "INDIGO LINK", role: "Network Connectivity & System", darkText: false),
    Swatch(hexVal: 0xD777D9, hexStr: "#D777D9", name: "ORCHID SHIELD", role: "Verified Escort & Perceived Safety", darkText: false),
    Swatch(hexVal: 0x222326, hexStr: "#222326", name: "CARBON DEEP", role: "Dark Foundation & Accessibility", darkText: false),
    Swatch(hexVal: 0xFFFFFF, hexStr: "#FFFFFF", name: "CLEAR WHITE", role: "High-Contrast Text & Legibility", darkText: true)
]

let pillW: CGFloat = 530
let pillH: CGFloat = 145
let pillStartX: CGFloat = 1944
let pillStartY: CGFloat = 230
let pillGap: CGFloat = 34

for (idx, sw) in swatches.enumerated() {
    let py = pillStartY + CGFloat(idx) * (pillH + pillGap)
    let pRect = CGRect(x: pillStartX, y: flipY(py, pillH), width: pillW, height: pillH)
    
    ctx.saveGState()
    // Pill background
    let pPath = CGPath(roundedRect: pRect, cornerWidth: pillH / 2, cornerHeight: pillH / 2, transform: nil)
    ctx.addPath(pPath)
    ctx.setFillColor(hexColor(sw.hexVal))
    ctx.fillPath()
    
    // Subtle border for black and white pills
    if sw.hexVal == 0x222326 || sw.hexVal == 0xFFFFFF {
        ctx.addPath(pPath)
        ctx.setStrokeColor(hexColor(sw.hexVal == 0x222326 ? 0xffffff : 0x000000, alpha: 0.18))
        ctx.setLineWidth(2)
        ctx.strokePath()
    }
    
    // Pill text inside
    let textColor = sw.darkText ? hexNSColor(0x111114) : hexNSColor(0xffffff)
    let subColor = sw.darkText ? hexNSColor(0x333338) : hexNSColor(0xffffff, alpha: 0.85)
    
    // Hex Code
    drawTextTop(sw.hexStr, x: pillStartX + 42, y: py + 38, font: NSFont.monospacedSystemFont(ofSize: 34, weight: .heavy), color: textColor, tracking: 1.0)
    
    // Token Name & Role
    drawTextTop(sw.name, x: pillStartX + 44, y: py + 82, font: NSFont.systemFont(ofSize: 14, weight: .bold), color: textColor, tracking: 0.5)
    drawTextTop(sw.role, x: pillStartX + 44, y: py + 104, font: NSFont.systemFont(ofSize: 13, weight: .medium), color: subColor)
    ctx.restoreGState()
}

// -------------------------------------------------------------
// SAVE TO PNG
// -------------------------------------------------------------
guard let finalImg = ctx.makeImage() else {
    print("Failed to make final image")
    exit(1)
}

let rep = NSBitmapImageRep(cgImage: finalImg)
guard let pngData = rep.representation(using: .png, properties: [:]) else {
    print("Failed to encode PNG")
    exit(1)
}

let outPath = "/Users/silviaemuli/.gemini/antigravity/scratch/portfolio/assets/mia/mia-brand-identity-hero.png"
try? pngData.write(to: URL(fileURLWithPath: outPath))
print("Successfully generated 16:9 hero bento board at \(outPath) (\(Int(W))x\(Int(H)))")
