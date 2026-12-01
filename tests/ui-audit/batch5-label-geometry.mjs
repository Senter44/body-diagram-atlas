// Runs inside the browser. Test entire text boxes, including gaps between letters.
export function labelGeometry(svg) {
  const visible=e=>{
    let opacity=1;
    for(let n=e;n && n!==svg.parentElement;n=n.parentElement) {
      const css=getComputedStyle(n);
      if(css.display==='none' || css.visibility==='hidden') return false;
      opacity*=Number(css.opacity);
    }
    return opacity>.2;
  };
  const labels=[...svg.querySelectorAll('text')].filter(visible).map(e=>({label:e.textContent,box:e.getBoundingClientRect()}));
  const hits=[];
  for(const shape of svg.querySelectorAll('path,rect,line,polyline,polygon,circle,ellipse')) {
    if(shape.closest('defs') || !shape.getTotalLength || !visible(shape)) continue;
    const css=getComputedStyle(shape);
    if(css.stroke==='none' || css.strokeOpacity==='0') continue;
    const length=shape.getTotalLength(),matrix=shape.getScreenCTM();
    for(let d=0;d<=length;d+=.75) {
      const local=shape.getPointAtLength(d),p=new DOMPoint(local.x,local.y).matrixTransform(matrix);
      const radius=parseFloat(css.strokeWidth)*Math.max(Math.abs(matrix.a),Math.abs(matrix.d))/2;
      for(const {label,box:b} of labels) if(p.x+radius>b.left && p.x-radius<b.right && p.y+radius>b.top && p.y-radius<b.bottom) {
        hits.push(`${label}: ${shape.dataset.labelFor || shape.dataset.anatomy || shape.tagName}`);break;
      }
    }
  }
  const overlaps=[];
  for(let i=0;i<labels.length;i++) for(let j=i+1;j<labels.length;j++) {
    const a=labels[i].box,b=labels[j].box;
    if(a.right>b.left && a.left<b.right && a.bottom>b.top && a.top<b.bottom) overlaps.push([labels[i].label,labels[j].label]);
  }
  globalThis.__atlasLabelDiagnostics={hits:[...new Set(hits)],overlaps};
  return {labelsClearOfEveryDrawingLine:hits.length===0,strictVisibleLabelSeparation:overlaps.length===0};
}
