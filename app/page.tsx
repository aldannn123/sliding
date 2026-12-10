import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-white">
      <header
      style={{
    position: "sticky",
    top: 0,
    zIndex: 50,
    backgroundColor: "white",
    width: "100%",
    borderBottom: "1px solid #eee",
  }}>
      <div className="text-sm flex flex-col lg:flex-row 
      lg:justify-between lg:items-center text-black py-3 pl-48 pr-48">
        <Image
        className="cursor-pointer"
          src="/logo.png"
          alt="Logo"
          width={146}
          height={50}
          priority
          />

            <div className="lg:px-4 lg:py-4 font-sans hover:bg-[#F56618] cursor-pointer font-[px12]">KATEGORI</div>
            <div className="lg:px-4 lg:py-4 font-sans hover:bg-[#F56618] cursor-pointer font-[px12]">PENGHASILAN TAMBAHAN</div>
            <div className="lg:px-4 lg:py-4 font-sans hover:bg-[#F56618] cursor-pointer font-[px12]">PROMO</div>
            <div className="lg:px-4 lg:py-4 font-sans hover:bg-[#F56618] cursor-pointer font-[px12]">BUKU GRATIS</div>
            <div className="lg:px-4 lg:py-4 font-sans hover:bg-[#F56618] cursor-pointer font-[px12]">PEMBELIAN</div>
            <div className="lg:px-4 lg:py-4 font-sans hover:bg-[#F56618] cursor-pointer font-[px12]">BLOG</div>
            <div className="lg:px-4 lg:py-4 font-sans hover:bg-[#F56618] cursor-pointer font-[px12]">E-BOOK RESELLER</div>

            <Image
            className="cursor-pointer"
            src="/shopping.png"
            alt="Cart"
            width={28}
            height={28}
            priority
          />
          <Image
          className="cursor-pointer"
            src="/search.svg"
            alt="Cart"
            width={28}
            height={28}
            priority
          />
          <Image
          className="cursor-pointer"
            src="/profile.png"
            alt="Profile"
            width={28}
            height={28}
            priority
          />  
      </div>
      </header>
      <div className="mx-auto mt-10 h-[330px] w-full max-w-[1140px] overflow-hidden rounded-lg">
        <Image
          src="/bg.webp"
          alt="Promo Back to Campus Deepublish Store"
          width={1140}
          height={330}
          priority
          className="h-full w-full object-cover"
        />
      </div>

      {/*sebelum*/}
      <div className="items-center justify-center px-48 pt-13">
             <div className="text-xl font-urbanist text-[#cf0303] font-extrabold font-xl" > Buku Best Seller Agustus </div>
             <div className="gap-2 flex">          
             <div className="text-lg font-sans text-black font-[px10]">Diskon hingga 15% Pembelian via</div>
              <div className="pr-202 text-lg font-sans text-black font-[px16] font-extrabold">Website</div>
            </div>
     </div>
     
      
      {/* Konten */}
      <div className="mt-7 flex justify-center px-1">
        <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24]
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)]
         transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku1.jpg"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
              <div className=" flex-col "> Buku Aplikasi Internet of Things (IoT) 
                dengan ARDUINO dan ANDROID 
                “Membangun Smart Home dan Smart Robot berbasis Arduino dan Android” </div>
              <div className="flex justify-between items-center pr-2 pl-2 mt-2">
              <div className="font-bold text-red-600 line-through">Rp 72.000 </div> 
              <div className="font-bold text-red-600">Rp 61.200 </div>
            </div>
             </div>
             </div>

             <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24]
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku2.webp"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
              <div className=" flex-col text-sm]"> Buku Ajar Akuntansi Accurate </div>
              <div className="justify-between items-center pr-1 pl-1 gap-0.5 mt-38">
              <div className="font-bold text-red-600 line-through">Rp 176.000 </div> 
              <div className="font-bold text-red-600">Rp 149.600 </div>
            </div>
             </div>
             </div>

             <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24]
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku3.webp"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
              <div className=" flex-col text-sm]">Buku Ajar Konsultasi Istimewa Kedokteran Keluarga </div>
              <div className="justify-between items-center pr-3 pl-3 gap-1 mt-32">
              <div className="font-bold text-red-600 line-through">Rp 112.000 </div> 
              <div className="font-bold text-red-600">Rp 95.200 </div>
            </div>
             </div>
             </div>

             <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24]
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku4.webp"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
              <div className=" flex-col text-sm]">Buku Talasemia dan Morfologi Sel Darah Merah: 
                Dasar Teori dan Aplikasi dalam Skrining </div>
              <div className="justify-between items-center pr-3 pl-3 gap-1 mt-26">
              <div className="font-bold text-red-600 line-through">Rp 230.000 </div> 
              <div className="font-bold text-red-600">Rp 195.500 </div>
            </div>
             </div>
             </div>

             <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24]
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku5.webp"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
              <div className=" flex-col text-sm]">Buku Politik dan Manajemen Pemerintahan </div>
              <div className="justify-between items-center pr-3 pl-3 gap-1 mt-32">
              <div className="font-bold text-red-600 line-through">Rp 260.000 </div> 
              <div className="font-bold text-red-600">Rp 221.000 </div>
            </div>
             </div>
             </div>

             <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24]
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku6.webp"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
              <div className=" flex-col text-sm]">Buku Kuratorial Film: Program Film, Festival Film dan Arsip Film </div>
              <div className="justify-between items-center pr-3 pl-3 gap-1 mt-32">
              <div className="font-bold text-red-600 line-through">Rp 149.000 </div> 
              <div className="font-bold text-red-600">Rp 126.650 </div>
            </div>
             </div>
             </div>

             
             
        </div>
         <button className="px-4 py-2 pl-312 cursor-pointer hover:drop-shadow-lg
              trasnsision duration-300 self-center text-[#cf0303] font-extrabold font-sans ">
                 SEE MORE </button>

        {/*konten ke 2*/}
      <div className="items-center justify-center px-48 pt-13">
             <div className="text-xl font-urbanist text-[#cf0303] font-extrabold font-[px25]" >
               Produk Terlaris </div>
             
            
     </div>
     
      
      {/* Konten */}
      <div className="mt-7 flex justify-center px-6">
        <div className="max-w-[190] cursor-pointer overflow-hidden rounded-100 rounded-[24] max-h-110
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)] 
         transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku7.png"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
            <div>⭐⭐⭐⭐⭐</div>
              <div className=" flex-col "> Buku Dasar Cyber Security dan Forensic </div>
              <div className="justify-between items-center pr-3 pl-3 gap-1 mt-16">
              <div className="font-bold text-red-600 line-through">Rp 165.000 </div> 
              <div className="font-bold text-red-600">Rp 140.250 </div>
            </div>
             </div>
             </div>

             <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24] max-h-110
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku8.webp"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
            <div>⭐⭐⭐⭐⭐</div>
              <div className=" flex-col text-sm]"> Buku Seri Kemahiran Hukum: Terampil Menangani 
                Perkara Perdata </div>
              <div className="justify-between items-center pr-3 pl-3 gap-1 mt-4">
              <div className="font-bold text-red-600 line-through">Rp 153.000 </div> 
              <div className="font-bold text-red-600">Rp 130.050 </div>
            </div>
             </div>
             </div>

             <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24] max-h-110
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku9.jpg"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
            <div>⭐⭐⭐⭐⭐</div>
              <div className=" flex-col text-sm]">Buku Dasar Autocad 2 Dimensi </div>
              <div className="flex justify-between items-center pr-2 pl-2 mt-16">
              <div className="font-bold text-red-600 line-through">Rp 58.000 </div> 
              <div className="font-bold text-red-600">Rp 49.300 </div>
            </div>
             </div>
             </div>

             <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24] max-h-110
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku10.webp"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
            <div>⭐⭐⭐⭐⭐</div>
              <div className=" flex-col text-sm]">Buku Perancangan Proses dan Pabrik Kimia </div>
              <div className="justify-between items-center pr-3 pl-3 gap-1 mt-10">
              <div className="font-bold text-red-600 line-through">Rp 385.000 </div> 
              <div className="font-bold text-red-600">Rp 327.250 </div>
            </div>
             </div>
             </div>

             <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24] max-h-110
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku11.webp"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
            <div>⭐⭐⭐⭐⭐</div>
              <div className=" flex-col text-sm]">Buku Garis Besar Hukum Formil Peradilan Agama </div>
              <div className="justify-between items-center pr-3 pl-3 gap-1 mt-10">
              <div className="font-bold text-red-600 line-through">Rp 178.000 </div> 
              <div className="font-bold text-red-600">Rp 151.300 </div>
            </div>
             </div>
             </div>

             <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24] max-h-110
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku12.webp"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
            <div>⭐⭐⭐⭐⭐</div>
              <div className=" flex-col text-sm]">Buku English Grammar (Pre-Intermediate) </div>
              <div className="justify-between items-center pr-3 pl-3 gap-1 mt-16">
              <div className="font-bold text-red-600 line-through">Rp 87.000 </div> 
              <div className="font-bold text-red-600">Rp 73.950 </div>
            </div>
             </div>
             </div>

             
             
        </div>
         <button className="px-4 py-2 pl-312 cursor-pointer hover:drop-shadow-lg
              trasnsision duration-300 self-center text-[#cf0303] font-extrabold font-sans "> 
              SEE MORE </button>

                 {/*sebelum*/}
      <div className="items-center justify-center px-48 pt-13">
             <div className="text-xl font-urbanist text-[#cf0303] font-extrabold font-[px25]" > Buku Teknologi 
              Best Seller</div>
             <div className="gap-2 flex">          
             <div className="text-lg font-sans text-black font-[px10]">Diskon hingga 15% Pembelian via</div>
              <div className="pr-202 text-lg font-sans text-black font-[px16] font-extrabold">Website</div>
            </div>
     </div>
     
      
      {/* Konten ke-3*/}
      <div className="mt-7 flex justify-center px-1">
        <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24] max-h-127
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)]
         transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku1.jpg"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
              <div className=" flex-col "> Buku Aplikasi Internet of Things (IoT) 
                dengan ARDUINO dan ANDROID 
                “Membangun Smart Home dan Smart Robot berbasis Arduino dan Android” </div>
              <div className="flex justify-between items-center pr-2 pl-2 mt-2">
              <div className="font-bold text-red-600 line-through">Rp 72.000 </div> 
              <div className="font-bold text-red-600">Rp 61.200 </div>
            </div>
             </div>
             </div>

             <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24] max-h-127
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku17.webp"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
              <div className=" flex-col text-sm]"> Buku Multimedia Internet of Things (M-IoT) </div>
              <div className="justify-between items-center pr-1 pl-1 gap-0.5 mt-32">
              <div className="font-bold text-red-600 line-through">Rp 465.000 </div> 
              <div className="font-bold text-red-600">Rp 395.250 </div>
            </div>
             </div>
             </div>

             <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24] max-h-127
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku13.webp"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
              <div className=" flex-col text-sm]">Buku Pemanfaatan Chatgpt dan Tools Ai untuk Mendukung Studi 
                dan Pekerjaan </div>
              <div className="justify-between items-center pr-3 pl-3 gap-1 mt-26">
              <div className="font-bold text-red-600 line-through">Rp 269.000 </div> 
              <div className="font-bold text-red-600">Rp 228.650 </div>
            </div>
             </div>
             </div>

             <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24] max-h-127
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku14.webp"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
              <div className=" flex-col text-sm]">Buku Internet Of Things dan Aplikasinya</div>
              <div className="justify-between items-center pr-3 pl-3 gap-1 mt-38">
              <div className="font-bold text-red-600 line-through">Rp 100.000 </div> 
              <div className="font-bold text-red-600">Rp 85.000 </div>
            </div>
             </div>
             </div>

             <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24] max-h-127
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku15.webp"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
              <div className=" flex-col text-sm]">Buku Sistem Operasi Algoritma Penjadwalan CPU </div>
              <div className="justify-between items-center pr-3 pl-3 gap-1 mt-32">
              <div className="font-bold text-red-600 line-through">Rp 141.000 </div> 
              <div className="font-bold text-red-600">Rp 119.850 </div>
            </div>
             </div>
             </div>

             <div className="max-w-[190] cursor-pointer overflow-hidden rounded-[24] max-h-127
         bg-white p-3 border border-gray-200/80 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-all duration-300 
         hover:-translate-y-2 hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
          <Image
            src="/buku16.webp"
            alt="Buku"
            width={260}
            height={320}
            className="h-auto w-full rounded-[10px] object-cover"
          />
           <div className=" py-2 text-black ">
              <div className=" flex-col text-sm]">Buku Ajar Komputer Terapan SAP2000 untuk Program Vokasi dan Terapan </div>
              <div className="justify-between items-center pr-3 pl-3 gap-1 mt-26">
              <div className="font-bold text-red-600 line-through">Rp 245.000 </div> 
              <div className="font-bold text-red-600">Rp 208.250 </div>
            </div>
             </div>
             </div>

             
        {/*logo univ*/}     
        </div>
         <div className="flex gap-5 justify-between items-center px-48 pt-13">
          <Image
            src="/ugm.jpg"
            alt="See More"
            width={120}
            height={120}
            className="h-auto w-auto"
          />
          <Image
            src="/uii.jpg"
            alt="See More"
            width={120}
            height={120}
            className="h-auto w-auto"
          />
          <Image
            src="/uad.jpg"
            alt="See More"
            width={120}
            height={120}
            className="h-auto w-auto"
          />
          <Image
            src="/umy.jpg"
            alt="See More"
            width={120}
            height={120}
            className="h-auto w-auto"
          />
          <Image
            src="/s.webp"
            alt="See More"
            width={120}
            height={120}
            className="h-auto w-auto"
          />
          <Image
            src="/bukunesia.png"
            alt="See More"
            width={120}
            height={120}
            className="h-auto w-auto"
          />
       
         </div>
         {/*main event*/}
         <div className="flex items-center justify-center px-48 pt-13">
          <div className="max-w-[380] cursor-pointer overflow-hidden rounded-[24] max-h-127
         bg-white p-3">
          <Image
            src="/perkuat.webp"
            alt="event"
            width={380}
            height={210}
            className=" rounded-t-[10px]"
            
          />
          <div className=" py-2 text-black font-extrabold font-sans text-xl ">
            Perkuat Budaya Literasi, Deepublish Store Goes To Campus Angkat Tema “Grow Before You Go”
          </div>
          <div>
            Maret 6, 2026 /// Maret 6, 2026
          </div>
          <div className="cursor-pointer text-black font-bold mt-18">Read More  </div>
          </div>

          <div className="max-w-[380] cursor-pointer overflow-hidden rounded-[24] max-h-127
         bg-white p-3">
            <Image
            src="/inves.webp"
            alt="event"
            width={380}
            height={210}
            className="rounded-t-[10px]"
            
          />
           <div className=" py-2 text-black font-extrabold font-sans text-xl ">
            Investasi Diri Menuju Generasi Emas: Deepublish Store Hadirkan Direktur
             Beasiswa LPDP dalam Puncak HUT 16 Tahun
          </div>
          <div>
            Maret 13, 2026 /// Maret 13, 2026
          </div>
          <div className="cursor-pointer text-black font-bold mt-8">Read More  </div>
          
          </div>
          

          <div className="max-w-[380] cursor-pointer overflow-hidden rounded-[24] max-h-127
         bg-white p-3">
          <Image
            src="/deep.webp"
            alt="event"
            width={380}
            height={2200}
            className=" rounded-t-[10px] "
          />
          <div className=" py-2 text-black font-extrabold font-sans text-xl ">
            Deepublish Store dan UPT Perpustakaan UNU Yogyakarta Bersinergi dalam Diskusi Pustaka
             Indonesia: Membangun Perpustakaan yang Relevan Lewat Digital Marketing
          </div>
          <div>
            Maret 13, 2026 /// Maret 13, 2026
          </div>
          <div className="cursor-pointer text-black font-bold mt-2">Read More  </div>
          </div>
         </div>


         {/*rounded orange*/}
        <div className="pr-10 items-center justify-center rounded-full bg-[#cf0303] w-10 h-1"/>
    
        <div className="text-black  text-3xl font-semibold font-sans justify-center text-center">Apakah 
          Kamu Butuh Buku Referensi 
          Kuliah?</div>
          <div className="flex text-black text-xl justify-center gap-0.5 mt-3">Dapatkan buku 
            kuliah terbaik dan terlengkap dengan harga paling pas
             di kantong mahasiswa hanya di <strong> Deepublish 
              Store</strong></div>    

      <footer className="mt-16 border-t-4 border-cyan-400 bg-white text-black">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 py-12 text-sm leading-6 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.4fr_0.8fr_1.7fr] lg:gap-8">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Image
                src="/logo%20dep.jpg"
                alt="Logo Deepublish Store"
                width={46}
                height={56}
                className="h-14 w-auto object-contain"
              />
              <span className="font-bold leading-tight text-orange-600">
                deepublish
                <br />
                store
              </span>
            </div>
            <p>
              Deepublish Store adalah toko buku online dengan berbagai pilihan
              buku kuliah berkualitas dan terlengkap.
            </p>

            <h2 className="mb-2 mt-8 text-lg font-bold">IKUTI KAMI</h2>
            <p>Facebook · YouTube · Instagram · Spotify</p>
            <p className="mt-4">
              © 2026 All Right Reserved. Toko Buku Deepublish – CV. Budi Utama
            </p>

            <h2 className="mb-2 mt-8 text-lg font-bold">JAM PELAYANAN</h2>
            <p className="font-semibold">Senin - Jumat pukul 08.00 - 17.00 WIB</p>
            <p className="text-xs">
              (Pesan Sabtu/Minggu akan diproses Hari Senin)
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold">LAYANAN</h2>
            <ul className="space-y-1">
              <li>· Menerbitkan Buku</li>
              <li>· Pengadaan Buku</li>
              <li>· Afiliasi Buku</li>
              <li>· Reseller Buku</li>
              <li>· Ebook Bisnis [Free]</li>
              <li>· Katalog Buku</li>
              <li>· Mitra Toko</li>
            </ul>

            <h2 className="mb-2 mt-6 text-lg font-bold">ALAMAT</h2>
            <p>
              Jl. Rajawali G. Elang 6 No 3 RT/RW 005/033, Drono, Sardonoharjo,
              Ngaglik, Sleman, D.I Yogyakarta 55581
            </p>

            <h2 className="mb-2 mt-6 text-lg font-bold">KONTAK KAMI</h2>
            <ul className="space-y-1">
              <li>◉ CS Pembelian Retail : 0815-1989-7193 (WA)</li>
              <li>◉ CS Marketplace : 0811-2845-901 (WA)</li>
              <li>◉ CS Reseller 1 : 0858-7818-8344 (WA)</li>
              <li>◉ CS Pengadaan Buku 1 : 0812-8630-4188 (WA)</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold">BELANJA</h2>
            <ul className="space-y-1">
              <li>· Testimoni</li>
              <li>· Informasi</li>
              <li>· Cara Belanja</li>
              <li>· Cara Bayar</li>
              <li>· Proses Pengiriman</li>
              <li>· PROMO ⚡</li>
            </ul>

            <h2 className="mb-2 mt-6 text-lg font-bold">TENTANG KAMI</h2>
            <ul className="space-y-1">
              <li>· FAQ</li>
              <li>· About Us</li>
              <li>· EVENT PENTING 🚀</li>
              <li>· Testimoni</li>
              <li>· Buletin</li>
              <li>· Tentang Kami</li>
              <li>· Ajukan Partnership</li>
              <li>· Karir</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold">MARKETPLACE</h2>
            <p>Shopee · Lazada · Blibli · TikTok Shop · Tokopedia</p>

            <h2 className="mb-2 mt-5 text-lg font-bold">PEMBAYARAN</h2>
            <p>BCA · DANA · BANK BRI · QRIS · Mandiri · BNI</p>

            <h2 className="mb-2 mt-5 text-lg font-bold">PENGIRIMAN</h2>
            <p>Wahana · JNE · J&amp;T Express</p>
          </div>
        </div>
      </footer>

      </div>
  );
}