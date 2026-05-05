import courses from "../data/courses.js";
import User from "../models/User.js";

const buildSolvedSet = (user) => {
  if (Array.isArray(user.solvedProblems) && user.solvedProblems.length > 0) {
    return new Set(user.solvedProblems);
  }
  return new Set();
};

const computeLessonCompletion = (course, solvedSet) =>
  course.lessons.map((lesson) => {
    const problems = Array.isArray(lesson.problems) ? lesson.problems : [];
    if (problems.length === 0) return false;
    return problems.every((slug) => solvedSet.has(slug));
  });

export const listCourses = async (req, res) => {
  try {
    const user = await User.findById(req.user?.id).lean();
    if (!user) return res.status(404).json({ error: "User not found" });

    const { page = "1", limit = "10" } = req.query || {};
    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(50, Math.max(1, Number(limit) || 10));

    const solvedSet = buildSolvedSet(user);
    const total = courses.length;
    const slice = courses.slice((pageNum - 1) * limitNum, pageNum * limitNum);
    const list = slice.map((course) => {
      const completion = computeLessonCompletion(course, solvedSet);
      const completedLessons = completion.filter(Boolean).length;
      return {
        slug: course.slug,
        title: course.title,
        description: course.description,
        lessonCount: course.lessons.length,
        completedLessons,
      };
    });

    return res.json({ courses: list, page: pageNum, limit: limitNum, total });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getCourse = async (req, res) => {
  try {
    const { slug } = req.params;
    const course = courses.find((item) => item.slug === slug);
    if (!course) return res.status(404).json({ error: "Course not found" });

    const user = await User.findById(req.user?.id).lean();
    if (!user) return res.status(404).json({ error: "User not found" });

    const solvedSet = buildSolvedSet(user);
    const completion = computeLessonCompletion(course, solvedSet);
    const lessons = course.lessons.map((lesson, index) => ({
      ...lesson,
      index,
      completed: Boolean(completion[index]),
      locked: index > 0 && !completion[index - 1],
    }));

    return res.json({
      course: {
        slug: course.slug,
        title: course.title,
        description: course.description,
        lessons,
        completedLessons: completion
          .map((done, index) => (done ? index : null))
          .filter((value) => value !== null),
      },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const completeLesson = async (req, res) => {
  try {
    const { slug } = req.params;
    const { index } = req.body || {};
    if (index == null) return res.status(400).json({ error: "index is required" });

    const course = courses.find((item) => item.slug === slug);
    if (!course) return res.status(404).json({ error: "Course not found" });

    const user = await User.findById(req.user?.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    const lessonIndex = Number(index);
    if (Number.isNaN(lessonIndex) || lessonIndex < 0 || lessonIndex >= course.lessons.length) {
      return res.status(400).json({ error: "Invalid lesson index" });
    }

    let progress = user.courses.find((item) => item.slug === slug);
    if (!progress) {
      progress = { slug, completedLessons: [] };
      user.courses.push(progress);
    }
    const completed = new Set(progress.completedLessons || []);
    completed.add(lessonIndex);
    progress.completedLessons = Array.from(completed);

    await user.save();
    return res.json({ ok: true, completedLessons: progress.completedLessons });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const incompleteLesson = async (req, res) => {
  try {
    const { slug } = req.params;
    const { index } = req.body || {};
    if (index == null) return res.status(400).json({ error: "index is required" });

    const course = courses.find((item) => item.slug === slug);
    if (!course) return res.status(404).json({ error: "Course not found" });

    const user = await User.findById(req.user?.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    const lessonIndex = Number(index);
    if (Number.isNaN(lessonIndex) || lessonIndex < 0 || lessonIndex >= course.lessons.length) {
      return res.status(400).json({ error: "Invalid lesson index" });
    }

    const progress = user.courses.find((item) => item.slug === slug);
    if (!progress) {
      return res.json({ ok: true, completedLessons: [] });
    }

    progress.completedLessons = (progress.completedLessons || []).filter((item) => item !== lessonIndex);
    await user.save();
    return res.json({ ok: true, completedLessons: progress.completedLessons });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
