import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "../api/axios";
import "../styles/courses.css";

export default function CourseDetail() {
  const { slug } = useParams();
  const bookmarkKey = `skillsprint-course-bookmarks-${slug}`;
  const deadlineKey = `skillsprint-course-deadline-${slug}`;
  const [course, setCourse] = useState(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [bookmarkedLessons, setBookmarkedLessons] = useState(() => {
    try {
      const raw = localStorage.getItem(bookmarkKey);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed)
        ? parsed.map((value) => Number(value)).filter(Number.isFinite)
        : [];
    } catch {
      return [];
    }
  });
  const [deadlineDate, setDeadlineDate] = useState(() => {
    try {
      const raw = localStorage.getItem(deadlineKey);
      if (!raw) return "";
      const parsed = JSON.parse(raw);
      return parsed?.targetDate ? String(parsed.targetDate) : "";
    } catch {
      return "";
    }
  });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(`/api/courses/${slug}`);
        setCourse(res.data?.course || null);
      } catch (err) {
        setError(err.response?.data?.error || "Failed to load course");
      }
    };
    load();
  }, [slug]);

  useEffect(() => {
    try {
      localStorage.setItem(bookmarkKey, JSON.stringify(bookmarkedLessons));
    } catch {
      // Ignore persistence errors (private mode/storage restrictions).
    }
  }, [bookmarkKey, bookmarkedLessons]);

  const lessons = useMemo(() => {
    if (!course?.lessons || !Array.isArray(course.lessons)) return [];
    return course.lessons;
  }, [course]);

  const summary = useMemo(() => {
    const totalLessons = lessons.length;
    const completed = lessons.filter((lesson) => lesson.completed).length;
    const locked = lessons.filter((lesson) => lesson.locked).length;
    const open = Math.max(0, totalLessons - completed - locked);
    const totalProblems = lessons.reduce(
      (sum, lesson) => sum + (Array.isArray(lesson.problems) ? lesson.problems.length : 0),
      0
    );
    const percent = totalLessons ? Math.round((completed / totalLessons) * 100) : 0;
    return { totalLessons, completed, locked, open, totalProblems, percent };
  }, [lessons]);

  const continueLesson = useMemo(() => {
    const firstOpenIncomplete = lessons.find((lesson) => !lesson.locked && !lesson.completed);
    if (firstOpenIncomplete && firstOpenIncomplete.problems?.length) {
      return {
        lessonTitle: firstOpenIncomplete.title,
        lessonIndex: firstOpenIncomplete.index,
        problemSlug: firstOpenIncomplete.problems[0],
      };
    }

    const firstOpen = lessons.find((lesson) => !lesson.locked && lesson.problems?.length);
    if (!firstOpen) return null;

    return {
      lessonTitle: firstOpen.title,
      lessonIndex: firstOpen.index,
      problemSlug: firstOpen.problems[0],
    };
  }, [lessons]);

  const deadlinePlan = useMemo(() => {
    if (!deadlineDate) return null;
    try {
      const raw = localStorage.getItem(deadlineKey);
      const parsed = raw ? JSON.parse(raw) : null;
      const createdAt = parsed?.createdAt ? new Date(parsed.createdAt) : new Date();
      const target = new Date(deadlineDate);
      if (Number.isNaN(target.getTime()) || Number.isNaN(createdAt.getTime())) return null;

      const now = new Date();
      const totalMs = Math.max(1, target.getTime() - createdAt.getTime());
      const elapsedMs = Math.max(0, now.getTime() - createdAt.getTime());
      const expectedPercent = Math.min(100, Math.max(0, Math.round((elapsedMs / totalMs) * 100)));
      const behind = summary.percent + 5 < expectedPercent && now.getTime() <= target.getTime();
      const overdue = now.getTime() > target.getTime() && summary.percent < 100;
      return {
        expectedPercent,
        behind,
        overdue,
        targetLabel: target.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }),
      };
    } catch {
      return null;
    }
  }, [deadlineDate, deadlineKey, summary.percent]);

  const filteredLessons = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return lessons.filter((lesson) => {
      const isBookmarked = bookmarkedLessons.includes(lesson.index);
      const matchesStatus =
        statusFilter === "all"
          ? true
          : statusFilter === "bookmarked"
          ? isBookmarked
          : statusFilter === "completed"
          ? lesson.completed
          : statusFilter === "locked"
          ? lesson.locked
          : !lesson.locked && !lesson.completed;

      if (!matchesStatus) return false;
      if (!normalizedQuery) return true;

      const lessonTitle = String(lesson.title || "").toLowerCase();
      if (lessonTitle.includes(normalizedQuery)) return true;

      return (lesson.problems || []).some((problem) =>
        String(problem).toLowerCase().includes(normalizedQuery)
      );
    });
  }, [bookmarkedLessons, lessons, query, statusFilter]);

  const toggleBookmark = (lessonIndex) => {
    setBookmarkedLessons((prev) => {
      if (prev.includes(lessonIndex)) {
        return prev.filter((value) => value !== lessonIndex);
      }
      return [...prev, lessonIndex];
    });
  };

  const saveDeadline = () => {
    if (!deadlineDate) return;
    const payload = {
      targetDate: deadlineDate,
      createdAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(deadlineKey, JSON.stringify(payload));
    } catch {
      // Ignore local storage errors.
    }
  };

  const clearDeadline = () => {
    setDeadlineDate("");
    try {
      localStorage.removeItem(deadlineKey);
    } catch {
      // Ignore local storage errors.
    }
  };

  if (!course) {
    return (
      <div className="courses">
        <div className="courses-hero">
          <h2>Course</h2>
          <p>Loading course details...</p>
        </div>
        {error && <p className="support-error">{error}</p>}
      </div>
    );
  }

  return (
    <div className="courses">
      <div className="courses-hero">
        <h2>{course.title}</h2>
        <p>{course.description}</p>
        <div className="course-detail-meta">
          <span>{summary.completed}/{summary.totalLessons} lessons done</span>
          <span>{summary.open} open</span>
          <span>{summary.locked} locked</span>
          <span>{summary.totalProblems} problems</span>
          <span>{summary.percent}% complete</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${summary.percent}%` }} />
        </div>
      </div>

      {error && <p className="support-error">{error}</p>}

      {continueLesson && (
        <div className="course-continue-card">
          <div>
            <strong>Continue Learning</strong>
            <p>
              Next: Lesson {continueLesson.lessonIndex} - {continueLesson.lessonTitle}
            </p>
          </div>
          <Link className="lesson-btn" to={`/mock-tests/${continueLesson.problemSlug}`}>
            Resume Next Problem
          </Link>
        </div>
      )}

      <div className="course-deadline-card">
        <div>
          <strong>Course Deadline Planner</strong>
          <p>Set a target date and track if you are on schedule.</p>
          {deadlinePlan && (
            <p className={`deadline-state ${deadlinePlan.overdue ? "overdue" : deadlinePlan.behind ? "behind" : "ontrack"}`}>
              Target: {deadlinePlan.targetLabel} • Expected {deadlinePlan.expectedPercent}% • Actual {summary.percent}% •{" "}
              {deadlinePlan.overdue ? "Overdue" : deadlinePlan.behind ? "Behind schedule" : "On track"}
            </p>
          )}
        </div>
        <div className="deadline-controls">
          <input
            type="date"
            value={deadlineDate}
            onChange={(event) => setDeadlineDate(event.target.value)}
          />
          <button type="button" className="lesson-btn" onClick={saveDeadline}>
            Save Deadline
          </button>
          <button type="button" className="lesson-btn ghost" onClick={clearDeadline}>
            Clear
          </button>
        </div>
      </div>

      <div className="course-tools">
        <input
          type="text"
          value={query}
          placeholder="Search lessons or problem slug..."
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="course-filter-group">
          <button
            type="button"
            className={statusFilter === "all" ? "active" : ""}
            onClick={() => setStatusFilter("all")}
          >
            All
          </button>
          <button
            type="button"
            className={statusFilter === "open" ? "active" : ""}
            onClick={() => setStatusFilter("open")}
          >
            Open
          </button>
          <button
            type="button"
            className={statusFilter === "completed" ? "active" : ""}
            onClick={() => setStatusFilter("completed")}
          >
            Completed
          </button>
          <button
            type="button"
            className={statusFilter === "locked" ? "active" : ""}
            onClick={() => setStatusFilter("locked")}
          >
            Locked
          </button>
          <button
            type="button"
            className={statusFilter === "bookmarked" ? "active" : ""}
            onClick={() => setStatusFilter("bookmarked")}
          >
            Bookmarked
          </button>
        </div>
      </div>

      <div className="lesson-list">
        {filteredLessons.length === 0 && (
          <div className="lesson-card">
            <p className="support-error">No lessons match your current filters.</p>
          </div>
        )}
        {filteredLessons.map((lesson) => (
          <div className="lesson-card" key={`${course.slug}-${lesson.index}`}>
            <div className="lesson-head">
              <h3>{lesson.title}</h3>
              <div className="lesson-head-actions">
                <button
                  type="button"
                  className={`lesson-pin ${bookmarkedLessons.includes(lesson.index) ? "active" : ""}`}
                  onClick={() => toggleBookmark(lesson.index)}
                >
                  {bookmarkedLessons.includes(lesson.index) ? "Pinned" : "Pin"}
                </button>
                <span className={`lesson-status ${lesson.completed ? "done" : lesson.locked ? "locked" : "open"}`}>
                  {lesson.completed ? "Completed" : lesson.locked ? "Locked" : "Open"}
                </span>
              </div>
            </div>
            <div className="lesson-problems">
              {lesson.problems.map((problem) => (
                <Link
                  key={`${course.slug}-${lesson.index}-${problem}`}
                  to={lesson.locked ? "#" : `/mock-tests/${problem}`}
                  className={lesson.locked ? "locked-link" : ""}
                  onClick={(event) => {
                    if (lesson.locked) event.preventDefault();
                  }}
                >
                  {problem}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
