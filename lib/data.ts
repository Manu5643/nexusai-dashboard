export type Row = { id: number; name: string; channel: string; revenue: number; orders: number; status: "Active" | "Paused" };
export const rows: Row[] = [
{id:1,name:"Spring launch",channel:"Search",revenue:18400,orders:240,status:"Active"},
{id:2,name:"Retargeting",channel:"Social",revenue:13200,orders:180,status:"Active"},
{id:3,name:"Newsletter",channel:"Email",revenue:9200,orders:125,status:"Active"},
{id:4,name:"Brand awareness",channel:"Social",revenue:7100,orders:96,status:"Paused"},
{id:5,name:"Product updates",channel:"Email",revenue:5600,orders:82,status:"Active"},
{id:6,name:"Organic growth",channel:"Search",revenue:4800,orders:70,status:"Active"},
{id:7,name:"Summer preview",channel:"Social",revenue:3200,orders:45,status:"Paused"},
{id:8,name:"Welcome series",channel:"Email",revenue:2600,orders:38,status:"Active"}];
export const money = (n: number) => new Intl.NumberFormat("en-US", {style:"currency",currency:"USD",maximumFractionDigits:0}).format(n);
export function filterRows(query: string, status: string, sort: string) {
 const q=query.trim().toLowerCase();
 return rows.filter(r=>(r.name+" "+r.channel).toLowerCase().includes(q) && (status==="All" || r.status===status)).sort((a,b)=>sort==="name"?a.name.localeCompare(b.name):b.revenue-a.revenue);
}
