import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";
import "../styles/courses.css";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const pageSize = 6;

  useEffect(() => {
    const loadPage = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`/api/courses?page=1&limit=${pageSize}`);
        const list = res.data?.courses || [];
        const total = res.data?.total ?? 0;
        setCourses(list);
        setPage(1);
        setHasMore(list.length < total);
      } catch (err) {
        console.error("Courses load error:", err);
        if (err.response?.status === 401) {
          setError("Please login again to load courses.");
        } else if (err.response?.data?.error) {
          setError(err.response.data.error);
        } else {
          setError("Failed to load courses");
        }
      } finally {
        setLoading(false);
      }
    };
    loadPage();
  }, []);

  const loadMore = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const nextPage = page + 1;
      const res = await axios.get(`/api/courses?page=${nextPage}&limit=${pageSize}`);
      const list = res.data?.courses || [];
      const total = res.data?.total ?? 0;
      setCourses((prev) => {
        const next = [...prev, ...list];
        setHasMore(next.length < total);
        return next;
      });
      setPage(nextPage);
    } catch (err) {
      console.error("Courses load error:", err);
      setError(err.response?.data?.error || "Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="courses">
      <div className="courses-hero">
        <h2>Courses & Roadmaps</h2>
        <p>Follow structured tracks and unlock lessons step by step.</p>
      </div>

      {error && <p className="support-error">{error}</p>}

      <div className="courses-grid">
        {courses.map((course) => {
          const percent = course.lessonCount
            ? Math.round((course.completedLessons / course.lessonCount) * 100)
            : 0;
          return (
            <Link to={`/courses/${course.slug}`} className="course-card" key={course.slug}>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <div className="course-progress">
                <span>
                  {course.completedLessons}/{course.lessonCount} lessons
                </span>
                <span>{percent}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${percent}%` }} />
              </div>
            </Link>
          );
        })}
      </div>

      {hasMore && (
        <div className="courses-actions">
          <button type="button" onClick={loadMore} disabled={loading}>
            {loading ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </div>
  );
}
