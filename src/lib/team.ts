/** Ekip — kurgusal isimler. Yayından önce gerçek bilgilerle değiştirin. */
export const team = [
  { name: "Ahmet Yakup", role: "Kurucu Ortak", focus: ["Ticaret ve Şirketler", "Birleşme ve Satın Alma"], langs: "TR · EN", photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=640&q=80" },
  { name: "Emre Yalçın", role: "Kurucu Ortak", focus: ["Ceza ve Ekonomik Suçlar", "Uyuşmazlık Çözümü"], langs: "TR · DE", photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=640&q=80" },
  { name: "Defne Aydın", role: "Kıdemli Avukat", focus: ["Kurumsal Uyum", "KVKK"], langs: "TR · EN", photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=640&q=80" },
  { name: "Kerem Toprak", role: "Avukat", focus: ["Kurumsal İş Hukuku", "Tahkim"], langs: "TR · EN", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=640&q=80" },
];

export const initialsOf = (n: string) =>
  n
    .split(" ")
    .map((p) => p[0])
    .join("")
    .toLocaleUpperCase("tr-TR");
