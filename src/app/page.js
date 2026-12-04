import Image from 'next/image'
import Link from 'next/link'

const categories = [
  { title: 'عسل و شیرینی‌جات', examples: 'عسل گون، عسل چهل‌گیاه، حلوا ارده، نبات', dot: 'var(--honey)' },
  { title: 'لبنیات محلی', examples: 'کره، پنیر لیقوان، ماست چکیده، کشک', dot: 'var(--leaf)' },
  { title: 'صیفی‌جات و میوه', examples: 'سبزی ارگانیک، گوجه باغی، انار، سیب', dot: 'var(--pomegranate)' },
  { title: 'مربا و ترشی', examples: 'مرباهای خانگی، ترشی لیته، شیره، رب', dot: 'var(--pomegranate)' },
  { title: 'خشکبار و دمنوش', examples: 'گردو، توت خشک، بهارنارنج، گل‌گاوزبان', dot: 'var(--honey)' },
  { title: 'صنایع دستی روستایی', examples: 'سفال، گلیم، بافتنی، سبد حصیری', dot: 'var(--leaf)' },
]

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto grid w-[92%] max-w-6xl items-center gap-12 py-14 md:grid-cols-[1.15fr_1fr] md:py-20">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-4xl leading-[1.6] sm:text-5xl lg:text-6xl">
            مستقیم از کندو، باغ و مزرعه به خانه‌ی شما
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-9 text-[var(--ink)]/80">
            عسل، لبنیات، صیفی‌جات و مرباهای خانگی را بدون واسطه بخرید. پیش از ثبت سفارش، از خود
            تولیدکننده بپرسید که محصول از کجا آمده و کی برداشت شده است.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link
              href="/products"
              className="rounded-md bg-[var(--ink)] px-7 py-3.5 font-bold text-[var(--paper)] hover:bg-[var(--leaf)]"
            >
              مشاهده محصولات
            </Link>
            <Link
              href="/producers/join"
              className="font-semibold underline decoration-[var(--honey)] decoration-2 underline-offset-8 hover:text-[var(--pomegranate)]"
            >
              تولیدکننده هستید؟ فروشگاه بسازید
            </Link>
          </div>
        </div>

        {/* Arch photo + producer message */}
        <div className="relative mx-auto w-full max-w-md pb-10">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-[var(--leaf)]/20">
            <Image
              src="/img.jpg"
              alt="عسل و محصولات تازه از تولیدکننده"
              fill
              priority
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
            />
          </div>

          <figure className="absolute bottom-0 start-2 end-2 rounded-2xl rounded-es-sm bg-white p-4 shadow-xl sm:start-[-1.5rem] sm:end-auto sm:w-80">
            <figcaption className="text-sm font-bold text-[var(--leaf)]">
              مریم رحیمی، زنبوردار از سوادکوه
            </figcaption>
            <p className="mt-1.5 text-[15px] leading-7">
              سلام، عسل امسال ۴ مرداد برداشت شده. اگر دوست داشتید عکس کندوها را برایتان بفرستم.
            </p>
            <p className="mt-3 border-t border-[var(--ink)]/10 pt-3 text-sm text-[var(--ink)]/70">
              عسل چهل‌گیاه، ۱ کیلو · ۴۸۰٬۰۰۰ تومان
            </p>
          </figure>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto w-[92%] max-w-6xl pb-24">
        <h2 className="font-[family-name:var(--font-display)] text-3xl">دسته‌بندی محصولات</h2>

        <ul className="mt-8 grid border-b border-[var(--ink)]/15 md:grid-cols-2 md:gap-x-16">
          {categories.map((c) => (
            <li key={c.title} className="border-t border-[var(--ink)]/15">
              <Link href="/products" className="group flex items-start gap-4 py-6">
                <span
                  className="mt-3 h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: c.dot }}
                  aria-hidden="true"
                />
                <span>
                  <span className="block font-[family-name:var(--font-display)] text-2xl group-hover:text-[var(--pomegranate)]">
                    {c.title}
                  </span>
                  <span className="mt-1 block text-[15px] leading-7 text-[var(--ink)]/65">
                    {c.examples}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}