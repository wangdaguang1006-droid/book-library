import { HashRouter, Routes, Route, Link, Outlet, useParams, useSearchParams } from 'react-router-dom';
import BookCard from './BookCard';
function Home() {
  return <section><h1>Welcome to Book Library</h1><p>Explore our book catalog.</p><Link to="/books">View catalog</Link></section>;
}
function BooksLayout() {
  return <section><h1>Book Catalog</h1><nav className="genres"><Link to="/books">All books</Link><Link to="/books?genre=fiction">Fiction</Link><Link to="/books?genre=science">Science</Link></nav><Outlet /></section>;
}
function Catalog() {
  const [searchParams] = useSearchParams();
  const genre = searchParams.get('genre');
  return <>{genre && <p>Selected genre: {genre}</p>}<div className="books">
    <BookCard title="The Secret Garden" author="Frances Hodgson Burnett" genre="Fiction" availability="Available" url="/books/BK01" />
    <BookCard title="A Brief History of Time" author="Stephen Hawking" genre="Science" availability="On loan" url="/books/BK02" />
    <BookCard title="The Time Machine" author="H. G. Wells" genre="Fiction" availability="Available" url="/books/BK03" />
    <BookCard title="Cosmos" author="Carl Sagan" genre="Science" availability="Available" url="/books/BK04" />
  </div></>;
}
function BookDetails() {
  const { id } = useParams();
  return <div><h2>Book ID: {id}</h2><Link to="/books">Back to catalog</Link></div>;
}
export default function App() {
  return <HashRouter><header><strong>Book Library</strong><nav><Link to="/">Home</Link><Link to="/books">Catalog</Link></nav></header><main><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/books" element={<BooksLayout />}><Route index element={<Catalog />} /><Route path=":id" element={<BookDetails />} /></Route>
  </Routes></main></HashRouter>;
}
