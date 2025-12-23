import { useParams, Link } from "react-router-dom";

const blogs = [
  { 
    id: 1, 
    title: "Getting Started with React", 
    excerpt: "Learn the fundamentals of React and build your first component-based application.",
    content: "React is a powerful JavaScript library for building user interfaces. In this comprehensive guide, we'll explore the core concepts of React including components, props, state, and hooks. You'll learn how to create reusable components and manage application state effectively.\n\nReact's component-based architecture makes it easy to build complex UIs by breaking them down into smaller, reusable pieces. Each component manages its own state and can be composed together to create sophisticated applications.\n\nWhether you're building a simple website or a complex web application, React provides the tools and patterns you need to create maintainable and scalable code.",
    author: "Sarah Johnson",
    date: "March 15, 2024",
    readTime: "5 min read"
  },
  { 
    id: 2, 
    title: "Modern CSS Techniques", 
    excerpt: "Discover advanced CSS features like Grid, Flexbox, and custom properties for modern web design.",
    content: "CSS has evolved tremendously over the years. Modern CSS techniques like CSS Grid and Flexbox have revolutionized how we approach layout design. Custom properties (CSS variables) allow for more maintainable and dynamic styling.\n\nCSS Grid provides a two-dimensional layout system that makes it easy to create complex layouts with just a few lines of code. Flexbox excels at one-dimensional layouts and is perfect for aligning items and distributing space.\n\nCustom properties bring the power of variables to CSS, allowing you to create more maintainable stylesheets and enable dynamic theming capabilities.",
    author: "Mike Chen",
    date: "March 12, 2024",
    readTime: "7 min read"
  },
  { 
    id: 3, 
    title: "JavaScript ES6+ Features", 
    excerpt: "Explore the latest JavaScript features that will make your code more elegant and efficient.",
    content: "JavaScript ES6 and beyond introduced many powerful features that have transformed how we write JavaScript. From arrow functions and destructuring to async/await and modules, these features make our code more readable, maintainable, and efficient.\n\nArrow functions provide a more concise syntax for writing functions, while destructuring allows you to extract values from arrays and objects in a clean, readable way.\n\nAsync/await makes working with asynchronous code much more intuitive, eliminating the need for complex promise chains and callback hell.",
    author: "Alex Rivera",
    date: "March 10, 2024",
    readTime: "6 min read"
  },
  { 
    id: 4, 
    title: "Building Responsive Layouts", 
    excerpt: "Master the art of creating layouts that work perfectly on all devices and screen sizes.",
    content: "Responsive design is no longer optional in today's multi-device world. Creating layouts that adapt seamlessly to different screen sizes requires understanding of flexible grids, media queries, and modern CSS techniques.\n\nThe key to responsive design is thinking mobile-first and progressively enhancing for larger screens. This approach ensures your content is accessible and usable on all devices.\n\nModern CSS features like CSS Grid and Flexbox make it easier than ever to create responsive layouts that maintain their integrity across different viewport sizes.",
    author: "Emma Davis",
    date: "March 8, 2024",
    readTime: "8 min read"
  }
];

function BlogDetail() {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) {
    return (
      <div className="not-found">
        <h2>Blog post not found</h2>
        <Link to="/" className="back-button">← Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="blog-detail">
      <Link to="/" className="back-button">← Back to Blog</Link>
      
      <h1>{blog.title}</h1>
      
      <div className="blog-meta">
        <span>By {blog.author}</span>
        <span>{blog.date}</span>
        <span>{blog.readTime}</span>
      </div>
      
      <div className="blog-content">
        {blog.content.split('\n\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

export default BlogDetail;
