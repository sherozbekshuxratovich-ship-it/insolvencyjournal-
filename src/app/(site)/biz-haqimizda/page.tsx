import { Scale, Gavel, FileText, BarChart3, Globe, PenLine } from "lucide-react";

export const metadata = { title: "Biz haqimizda | Insolvency Journal" };

const DIRECTIONS = [
  {
    icon: FileText,
    title: "Qonunchilik va huquqiy tahlil",
    text: "To‘lovga qobiliyatsizlik sohasidagi qonunlar, farmonlar, qarorlar va boshqa normativ-huquqiy hujjatlardagi yangiliklar hamda ularning amaliy ahamiyati.",
  },
  {
    icon: Gavel,
    title: "Sud amaliyoti",
    text: "Iqtisodiy sudlarda ko‘rib chiqilayotgan ishlar, sud hujjatlari, huquqiy pozitsiyalar va dolzarb sud amaliyotining tahlili.",
  },
  {
    icon: Scale,
    title: "Sud boshqaruvchilari faoliyati",
    text: "Sud boshqaruvchilarining kasbiy faoliyati, malakasi, huquq va majburiyatlari, attestatsiya jarayonlari hamda professional rivojlanishi.",
  },
  {
    icon: BarChart3,
    title: "Iqtisodiyot va moliyaviy tahlil",
    text: "Korxonalarning moliyaviy holati, qarzdorlik, kreditorlik munosabatlari, iqtisodiy nochorlik sabablari va moliyaviy sog‘lomlashtirish mexanizmlari.",
  },
  {
    icon: Globe,
    title: "Xalqaro tajriba",
    text: "Xorijiy mamlakatlarda to‘lovga qobiliyatsizlik institutining rivojlanishi, xalqaro standartlar, zamonaviy yondashuvlar va ilg‘or tajribalar.",
  },
  {
    icon: PenLine,
    title: "Tahliliy maqolalar va ekspert fikrlari",
    text: "Soha mutaxassislari, huquqshunoslar, iqtisodchilar va amaliyotchilarning ilmiy-amaliy maqolalari, tahlillari va fikrlari.",
  },
];

const PRINCIPLES = [
  { title: "Xolislik", text: "axborotni imkon qadar betaraf va muvozanatli yoritish." },
  { title: "Ishonchlilik", text: "materiallarni rasmiy manbalar va tekshiriladigan ma’lumotlarga asoslash." },
  { title: "Professionallik", text: "murakkab huquqiy va iqtisodiy masalalarni chuqur tahlil qilish." },
  { title: "Ochiqlik", text: "soha mutaxassislari va mualliflar uchun bilim almashish imkoniyatini yaratish." },
  { title: "Dolzarblik", text: "sohadagi yangiliklar va muhim o‘zgarishlarni o‘z vaqtida yoritish." },
];

export default function BizHaqimizdaPage() {
  return (
    <div className="mx-auto max-w-[1000px] px-4 py-10 md:px-8">
      <header>
        <h1 className="text-3xl font-bold text-[#0b1930]">Biz haqimizda</h1>
        <p className="mt-3 text-xl font-semibold text-[#0b1930]">
          Insolvency Journal — to‘lovga qobiliyatsizlik sohasining axborot va
          tahlil maydoni
        </p>
        <p className="mt-2 text-sm font-medium text-[#ff6b00]">
          Iqtisodiy barqarorlik, huquqiy yechimlar va professional bilimlar bir
          platformada.
        </p>
      </header>

      <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#52627a]">
        <p>
          Insolvency Journal — to‘lovga qobiliyatsizlik, bankrotlik, sanatsiya,
          restrukturizatsiya va korxonalarni moliyaviy sog‘lomlashtirish
          yo‘nalishlariga ixtisoslashgan axborot-tahliliy platforma.
        </p>
        <p>
          Platformaning asosiy maqsadi — mazkur sohadagi qonunchilik
          yangiliklari, amaliy tajriba, iqtisodiy jarayonlar va xalqaro
          tendensiyalarni keng jamoatchilik hamda soha mutaxassislariga
          tushunarli, xolis va tizimli tarzda yetkazish.
        </p>
        <p>
          Biz to‘lovga qobiliyatsizlikni faqat iqtisodiy muammo sifatida emas,
          balki biznesni qayta tiklash, kreditorlar va qarzdorlar manfaatlari
          muvozanatini ta’minlash hamda iqtisodiy munosabatlarni
          sog‘lomlashtirishga xizmat qiluvchi muhim huquqiy institut sifatida
          yoritamiz.
        </p>
      </div>

      <section className="mt-10 rounded-2xl border border-[#e5eaf0] bg-white p-6">
        <h2 className="text-xl font-bold text-[#0b1930]">Bizning maqsadimiz</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#52627a]">
          <p>
            To‘lovga qobiliyatsizlik sohasida ishonchli axborot manbaini
            shakllantirish, professional bilimlar almashinuvini rivojlantirish va
            sohadagi islohotlar hamda ilg‘or tajribalarni keng targ‘ib qilish.
          </p>
          <p>
            Biz qonunchilikdagi o‘zgarishlarni sharhlash, dolzarb iqtisodiy
            masalalarni tahlil qilish va amaliyotda yuzaga kelayotgan
            muammolarga professional yondashuvlarni yoritishga intilamiz.
          </p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-[#0b1930]">
          Faoliyat yo‘nalishlarimiz
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {DIRECTIONS.map((d) => {
            const Icon = d.icon;
            return (
              <div
                key={d.title}
                className="rounded-2xl border border-[#e5eaf0] bg-white p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#fff1e6] text-[#ff6b00]">
                  <Icon size={20} />
                </span>
                <h3 className="mt-3 text-base font-bold text-[#0b1930]">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52627a]">
                  {d.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-10 rounded-2xl bg-[#071d33] p-6 text-white">
        <h2 className="text-xl font-bold">Bizning missiyamiz</h2>
        <p className="mt-3 text-sm leading-relaxed text-white/80">
          To‘lovga qobiliyatsizlik sohasida ochiq axborot muhitini
          rivojlantirish, huquqiy va iqtisodiy bilimlarni ommalashtirish hamda
          professional hamjamiyat shakllanishiga hissa qo‘shish.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-white/80">
          Bizning nazarimizda, har qanday iqtisodiy muammoning ortida tahlil,
          bilim va to‘g‘ri huquqiy yondashuvga ehtiyoj mavjud.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-[#0b1930]">
          Tahririyat tamoyillari
        </h2>
        <ul className="mt-4 space-y-3">
          {PRINCIPLES.map((p) => (
            <li
              key={p.title}
              className="rounded-xl border border-[#e5eaf0] bg-white px-5 py-4 text-sm text-[#52627a]"
            >
              <span className="font-semibold text-[#0b1930]">{p.title}</span> —{" "}
              {p.text}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 rounded-2xl border border-[#e5eaf0] bg-white p-6">
        <h2 className="text-xl font-bold text-[#0b1930]">
          Biz bilan birga rivojlaning
        </h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#52627a]">
          <p>
            Insolvency Journal — bu shunchaki yangiliklar platformasi emas. Bu
            to‘lovga qobiliyatsizlik sohasidagi bilimlar, professional tajriba
            va tahliliy qarashlarni birlashtiruvchi axborot maydonidir.
          </p>
          <p>
            Biz mutaxassislar, tadqiqotchilar, huquqshunoslar, iqtisodchilar,
            sud boshqaruvchilari va ushbu sohaga qiziquvchi barcha o‘quvchilarni
            hamkorlikka taklif etamiz.
          </p>
        </div>
        <p className="mt-4 text-sm font-semibold text-[#0b1930]">
          Insolvency Journal — sohani anglash, tahlil qilish va rivojlantirish
          uchun.
        </p>
      </section>
    </div>
  );
}