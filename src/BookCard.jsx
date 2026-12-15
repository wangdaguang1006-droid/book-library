import { Link } from 'react-router-dom';
export default function BookCard({ title, author, genre, availability, url }) {
  return <article className="book-card">
    <h2>{title}</h2>
    <p>Author: {author}</p>
    <p>Genre: {genre}</p>
    <p>Availability: <span className={availability === 'Available' ? 'available' : 'loan'}>{availability}</span></p>
    <Link to={url}>View book</Link>
  </article>;
}
