import type {Metadata} from 'next';
import AngleLanding from '@/components/AngleLanding';
import {marketingAngles} from '@/lib/marketing-angles';
const angle=marketingAngles["kepala-sekolah"];
export const metadata:Metadata={title:angle.role+' | SekolaPro',description:angle.description,openGraph:{title:angle.headline,description:angle.description,type:'website'}};
export default function Page(){return <AngleLanding slug="kepala-sekolah"/>;}
