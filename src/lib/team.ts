/** Ekip — kurgusal isimler. Yayından önce gerçek bilgilerle değiştirin. */
export const team = [
  { name: "Selin Karaca", role: "Kurucu Ortak", focus: ["Ticaret ve Şirketler", "Birleşme ve Satın Alma"], langs: "TR · EN" },
  { name: "Emre Yalçın", role: "Kurucu Ortak", focus: ["Ceza ve Ekonomik Suçlar", "Uyuşmazlık Çözümü"], langs: "TR · DE" },
  { name: "Defne Aydın", role: "Kıdemli Avukat", focus: ["Kurumsal Uyum", "KVKK"], langs: "TR · EN" },
  { name: "Kerem Toprak", role: "Avukat", focus: ["Kurumsal İş Hukuku", "Tahkim"], langs: "TR · EN" },
];

export const initialsOf = (n: string) =>
  n
    .split(" ")
    .map((p) => p[0])
    .join("")
    .toLocaleUpperCase("tr-TR");
