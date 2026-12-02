import { products } from '@/lib/site';
type Product = typeof products[number];
export default function ProductCard({product, index=0}:{product:Product;index?:number}) {
  return <article className="product-card"><div className={`product-mark ${product.tone}${product.wide ? ' wide' : ''}`}>{product.icon ? <img src={product.icon} alt="" /> : <span>{product.mark}</span>}<i>✳</i></div><div className="product-card-content"><span className="card-kicker">{product.category}</span><h3>{product.name}</h3><p className="product-tagline">{product.tagline}</p><p>{product.description}</p><ul className="product-capabilities">{product.capabilities.map(item=><li key={item}>{item}</li>)}</ul><a className="text-link" href={product.url} target="_blank" rel="noreferrer">Explore {product.name} <span>↗</span></a></div><span className="card-number">0{index+1}</span></article>;
}
