import { assets } from '../shared/assets';
import { AssetImage } from '../shared/AssetImage';

export function CarReveal() {
  return <div className="car-reveal" aria-hidden="true">
    <div className="reveal-haze" />
    <AssetImage src={assets.car} fallback={assets.cover} alt="" />
    <div className="reveal-ground" />
  </div>;
}
