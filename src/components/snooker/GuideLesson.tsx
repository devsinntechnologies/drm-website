import Link from "next/link";
import type { GuideLessonData } from "@/lib/snooker-media";
import SnookerScreenshot from "./SnookerScreenshot";
import styles from "./snooker.module.css";

export default function GuideLesson({ lesson }: { lesson: GuideLessonData }) {
  return <section id={lesson.id} aria-labelledby={`${lesson.id}-title`} data-no-tilt className={styles.lesson}>
    <div className={styles.lessonTitle}>
      <h2 id={`${lesson.id}-title`}>{lesson.title}</h2>
      <Link href={`#${lesson.id}`} className={styles.lessonLink} aria-label={`Direct link: ${lesson.title}`}>Lesson link</Link>
    </div>
    <div className={lesson.screen ? styles.lessonGrid : ""}>
      <div>
        <ol className={styles.instructions} data-guide-steps="">
          {lesson.instructions.map((instruction, index) => <li key={instruction}>
            <span data-guide-step="" style={{ transitionDelay: `${index * 90}ms` }} className="guide-step-badge guide-step-badge--lesson">{index + 1}</span>
            <span>{instruction}</span>
          </li>)}
        </ol>
        {lesson.note && <aside className={styles.note}><strong>Check with your club setup: </strong>{lesson.note}</aside>}
        <p className={styles.outcome}><strong>You should see: </strong>{lesson.outcome}</p>
      </div>
      {lesson.screen && <div className={styles.lessonMedia}>
        <SnookerScreenshot screen={lesson.screen} />
        {lesson.secondaryScreen && <div className={styles.smallMedia}><SnookerScreenshot screen={lesson.secondaryScreen} /></div>}
        {lesson.id === "sign-in" && <details className="text-sm text-muted">
          <summary className="cursor-pointer font-semibold text-primary">Club-branded sign-in example</summary>
          <p className="mt-3">This is the original club-branded login capture.</p>
          <div className={styles.smallMedia}><SnookerScreenshot screen="branding" /></div>
        </details>}
      </div>}
    </div>
  </section>;
}
