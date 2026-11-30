// Paket resmi SekolaPro. Aktivasi selalu melalui konfirmasi pembayaran Super Admin.
export const plans={
 monthly:{key:"monthly" as const,label:"SekolaPro · Bulanan",price:99000,days:30,caption:"Seluruh modul · 200 generator AI/bulan · template sekolah"},
 lifetime:{key:"lifetime" as const,label:"SekolaPro · Sekali Beli",price:149000,priceAfterPromo:599000,promoMemberLimit:100,days:null,caption:"Sekali bayar · akses seterusnya untuk satu sekolah"}
};
export const rupiah=(n:number)=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);

export const checkoutUrls={monthly:"https://cartordernow.form.id/sekolapro-akses-per-bulan-",lifetime:"https://cartordernow.form.id/sekolapro-akses-life-time---selamanya"} as const;
