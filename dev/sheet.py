import sys; from PIL import Image
d,out,cols=sys.argv[1],sys.argv[2],int(sys.argv[3]); n=sys.argv[4:]; W=int(1960/cols); ims=[Image.open(f'{d}/{x}.jpg') for x in n]; H=int(W*ims[0].height/ims[0].width); s=Image.new('RGB',(W*cols,H*(-(-len(n)//cols))))
for i,m in enumerate(ims): s.paste(m.resize((W,H),Image.LANCZOS),(i%cols*W,i//cols*H))
s.save(out,quality=90)
