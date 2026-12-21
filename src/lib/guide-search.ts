export const plainText = (value:string) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim();

export type GuideLink = {path:string; label:string; terms:string[]};

export function guideSearch(rows:GuideLink[]) {
  const byText=new Map<string,GuideLink[]>();
  const text: {value:string;row:GuideLink}[]=[];
  for (const row of rows) {
    if (!/^\/(?!\/)[\p{L}\p{M}0-9/-]*(?:#[a-z0-9-]+)?$/u.test(row.path) || row.path.includes('..')) continue;
    for (const value of new Set([row.label,...row.terms].map(plainText))) {
      if (!value) continue;
      const links=byText.get(value) ?? [];
      links.push(row);
      byText.set(value,links);
      text.push({value,row});
    }
  }
  return (query:string) => {
    const q=plainText(query);
    if (q.length<2) return [];
    const direct=byText.get(q);
    if (direct?.length) return direct.slice(0,4);
    const words=q.split(' ');
    const useful=words.filter(word=>!['goi','cuoc','dang','ky','viettel'].includes(word));
    const match=useful.length>=2 ? useful : words;
    const hits=new Map<string,{row:GuideLink;score:number}>();
    for (const {value,row} of text) {
      const phrase=' '+value+' ';
      if (!match.every(word=>phrase.includes(' '+word+' '))) continue;
      const matched=words.filter(word=>phrase.includes(' '+word+' ')).length;
      const score=(phrase.includes(' '+q+' ')?1000:0)+matched*100-value.length;
      const key=row.path.split('#')[0];
      if (!hits.has(key) || hits.get(key)!.score<score) hits.set(key,{row,score});
    }
    return Array.from(hits.values()).sort((a,b)=>b.score-a.score).slice(0,4).map(it=>it.row);
  };
}
