import { FaRegCalendarAlt } from "react-icons/fa";

import "./HomeBlog.css";
import useSiteContent from "../../website/useSiteContent";
import { assetUrl } from "../../services/api";

export default function HomeBlog() {
  const defaultBlogs = [
    {
      tag: "Interior Design",
      img: "https://images.unsplash.com/photo-1618220179428-22790b461013",
      date: "March 20, 2026",
      author: "John Mitchell",
      title: "10 Modern Construction Trends for 2026",
      desc: "Discover the latest trends shaping the construction industry.",
      read: "5 min read"
    },
    {
      tag: "Residential",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      date: "March 15, 2026",
      author: "Sarah Johnson",
      title: "Sustainable Building Practices That Save Costs",
      desc: "Learn how eco-friendly construction methods can reduce costs.",
      read: "7 min read"
    },
    {
      tag: "Interior Design",
      img: "https://images.unsplash.com/photo-1615874959474-d609969a20ed",
      date: "March 10, 2026",
      author: "Emily Davis",
      title: "Interior Design Tips for Commercial Spaces",
      desc: "Transform your commercial space with expert design strategies.",
      read: "6 min read"
    },
    {
      tag: "Residential",
      img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
      date: "March 15, 2026",
      author: "Sarah Johnson",
      title: "Sustainable Building Practices That Save Costs",
      desc: "Learn how eco-friendly construction methods can reduce costs.",
      read: "7 min read"
    }
  ];

  // Managed in Admin > Blog (falls back to the list above)
  const blogs = useSiteContent(
    (c) => c.blogs.map((b) => ({
      tag: b.category,
      img: assetUrl(b.image),
      date: b.date ? new Date(b.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "",
      author: b.author,
      title: b.title,
      desc: b.excerpt,
      read: b.readTime,
    })),
    defaultBlogs
  );

  return (
    <section className="homeblog">

      <h2 className="homeblog__title">Latest from Our Blog</h2>

      <p className="homeblog__sub">
        Stay updated with the latest construction trends, tips, and industry insights from our experts
      </p>

      <div className="homeblog__grid">

        {blogs.map((item, i) => (
          <div className="homeblog__card" key={i}>

            {/* IMAGE */}
            <div className="homeblog__image">
              <img src={item.img} alt="" />
              <span className="homeblog__tag">{item.tag}</span>
            </div>

            {/* CONTENT */}
            <div className="homeblog__content">

              <div className="homeblog__meta">
                <FaRegCalendarAlt />
                <span>{item.date}</span>
                <span className="dot">•</span>
                <span>{item.author}</span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.desc}</p>

              <div className="homeblog__footer">
                <span>{item.read}</span>
                <a href="#">Read More →</a>
              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}