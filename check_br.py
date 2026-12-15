from PIL import Image

head = Image.open("head_square.png")
# check average brightness of bottom right
w, h = head.size
print("Bottom right 100x100:", [head.getpixel((w - 50 + x, h - 50 + y)) for x in [0, 20, 40] for y in [0, 20, 40]])
