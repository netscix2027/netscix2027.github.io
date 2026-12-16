import PageHero from "@/components/PageHero";
import SectionNav from "@/components/SectionNav";
import { Badge } from "@/components/ui/badge";
import { PROGRAM_DAYS } from "@/lib/program";

export const metadata = { title: "Program | NetSciX 2027" };

export default function ProgramPage() {
  return (
    <>
      <PageHero
        title="Program"
        subtitle="The schedule for NetSciX 2027, and how to prepare your talk or poster."
        bgImage="/images/program-bg.jpg"
      />

      <SectionNav
        items={[
          { id: "preliminary", label: "Preliminary program" },
          { id: "guidelines", label: "Presentation guidelines" },
        ]}
      />

      <section id="preliminary" className="bg-white">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <Badge variant="amber">Schedule</Badge>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl font-bold text-ink">
            Preliminary program
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
          A preliminary version of the school day and the three conference days, details may still change.
          Times are in Hong Kong time.
          </p>

          <div className="mt-10 space-y-12">
            {PROGRAM_DAYS.map((day) => (
              <section key={day.id} id={day.id}>
                <h3 className="font-serif text-xl md:text-2xl font-bold text-ink">
                  {day.title}
                  <span className="mt-1 block font-sans text-sm font-normal text-muted">
                    {day.date}
                  </span>
                </h3>
                <ol className="mt-4 divide-y divide-gray-100 border-y border-gray-200">
                  {day.slots.map((slot) => (
                    <li
                      key={slot.time + slot.items.join()}
                      className="grid grid-cols-[6.75rem_1fr] gap-x-4 py-3 sm:grid-cols-[8rem_1fr]"
                    >
                      <time className="font-mono text-sm text-brand whitespace-nowrap">
                        {slot.time}
                      </time>
                      <div>
                        {slot.items.map((item) => (
                          <p key={item} className="text-ink leading-relaxed">
                            {item}
                          </p>
                        ))}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section id="guidelines" className="bg-gray-50 border-t border-gray-200">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <Badge variant="blue">For presenters</Badge>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl font-bold text-ink">
            Presentation guidelines
          </h2>

          <h3 className="mt-10 font-serif text-xl font-bold text-ink">Contributed talks</h3>
          <p className="mt-4 text-gray-600 leading-relaxed">
            A few practical notes will help your talk go smoothly.
          </p>
          <ul className="hyphen-list mt-4 space-y-3 text-sm text-gray-700">
            <li>Your presentation ID is listed in the program. Please use it when you name your file.</li>
          <li>
          Each presentation is scheduled to be 12 minutes maximum, followed by up to 3 minutes of questions. The schedule is quite tight, so please keep within the time limit.
            </li>
            <li>
              Slides for the parallel sessions will be loaded ahead of time on a shared laptop, so the
              change between talks stays short. You will not be allowed to present from your own laptop.
            </li>
            <li>
              Please upload a PDF or PowerPoint file following the email instructions we send you.
              Name it with your presentation ID (for example, 123.pptx), and send it by the evening
              before your talk.
            </li>
            <li>
              On the day, please arrive 10 minutes early, greet your session chair in the break
              just before your session, and check that your slides are ready.
            </li>
          </ul>

          <h3 className="mt-12 font-serif text-xl font-bold text-ink">Poster presentations</h3>

          <h4 className="mt-6 font-serif text-lg font-bold text-ink">Size and format</h4>
          <ul className="hyphen-list mt-4 space-y-3 text-sm text-gray-700">
            <li>
          Presenters should bring their own printed poster, and are not required to submit an electronic version..
            </li>
            <li>
              Please print your poster in portrait orientation, no larger than A0 (841 × 1189 mm, or
              33.1 × 46.8 inches).
            </li>
          </ul>

          <h4 className="mt-8 font-serif text-lg font-bold text-ink">Poster location</h4>
          <p className="mt-3 text-gray-600 leading-relaxed">
          Each day will hold one poster session. Posters will be displayed in the common area all day, and poster presentations and interaction will take place during the dedicated time periods as shown in the conference program.
          </p>
          <p className="mt-3 text-gray-600 leading-relaxed">
            Please hang it in your assigned spot before 09:30 am. Pushpins will be made available.
          </p>
        </div>
      </section>
    </>
  );
}
