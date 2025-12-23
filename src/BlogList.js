import { Link } from "react-router-dom";

const blogs = [
  { 
    id: 1, 
    title: "Getting Started with React", 
    excerpt: "Learn the fundamentals of React and build your first component-based application.",
    content: "React is a powerful JavaScript library for building user interfaces. In this comprehensive guide, we'll explore the core concepts of React including components, props, state, and hooks. You'll learn how to create reusable components and manage application state effectively.",
    author: "Sarah Johnson",
    date: "March 15, 2024",
    readTime: "5 min read"
  },
  { 
    id: 2, 
    title: "Modern CSS Techniques", 
    excerpt: "Discover advanced CSS features like Grid, Flexbox, and custom properties for modern web design.",
    content: "CSS has evolved tremendously over the years. Modern CSS techniques like CSS Grid and Flexbox have revolutionized how we approach layout design. Custom properties (CSS variables) allow for more maintainable and dynamic styling. In this article, we'll dive deep into these powerful features and show you how to use them effectively in your projects.",
    author: "Mike Chen",
    date: "March 12, 2024",
    readTime: "7 min read"
  },
  { 
    id: 3, 
    title: "JavaScript ES6+ Features", 
    excerpt: "Explore the latest JavaScript features that will make your code more elegant and efficient.",
    content: "JavaScript ES6 and beyond introduced many powerful features that have transformed how we write JavaScript. From arrow functions and destructuring to async/await and modules, these features make our code more readable, maintainable, and efficient. Let's explore the most important ES6+ features every developer should know.",
    author: "Alex Rivera",
    date: "March 10, 2024",
    readTime: "6 min read"
  },
  { 
    id: 4, 
    title: "Building Responsive Layouts", 
    excerpt: "Master the art of creating layouts that work perfectly on all devices and screen sizes.",
    content: "Responsive design is no longer optional in today's multi-device world. Creating layouts that adapt seamlessly to different screen sizes requires understanding of flexible grids, media queries, and modern CSS techniques. This guide will teach you how to build truly responsive layouts that provide excellent user experience across all devices.",
    author: "Emma Davis",
    date: "March 8, 2024",
    readTime: "8 min read"
  }
];

function BlogList() {
  return (
    <>
      <div className="header">
        <h1>Tech Blog</h1>
        <p>Discover the latest in web development and technology</p>
      </div>
      
      <div className="blog-grid">
        {blogs.map((blog) => (
          <div key={blog.id} className="blog-card">
            <h3>{blog.title}</h3>
            <div className="blog-meta">
              <span>By {blog.author}</span>
              <span>{blog.readTime}</span>
            </div>
            <p className="blog-excerpt">{blog.excerpt}</p>
            <Link to={`/blog/${blog.id}`} className="read-more">
              Read More
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}

export default BlogList;
