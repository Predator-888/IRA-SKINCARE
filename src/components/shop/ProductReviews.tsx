import { Star } from "lucide-react";

interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  text: string;
  skinType: string;
  age: string;
}

const mockReviews: Review[] = [
  { id: '1', name: 'Sarah M.', rating: 5, date: 'Oct 12, 2023', text: 'Completely transformed my skin texture. The hydration lasts all day without feeling greasy.', skinType: 'Combination', age: '28F' },
  { id: '2', name: 'Elena R.', rating: 4, date: 'Sep 28, 2023', text: 'Really good, but took about two weeks to see the full effect. Love the packaging.', skinType: 'Dry', age: '34F' },
  { id: '3', name: 'Jessica T.', rating: 5, date: 'Sep 15, 2023', text: 'Holy grail product! I have sensitive skin and this caused zero breakouts.', skinType: 'Sensitive', age: '22F' }
];

export function ProductReviews() {
  return (
    <div className="mt-20 border-t border-ira-deep/10 pt-16">
      <h3 className="font-display text-3xl text-ira-deep mb-8">Real Results</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockReviews.map((review) => (
          <div key={review.id} className="bg-white p-6 rounded-xl shadow-sm border border-ira-deep/5 flex flex-col">
            <div className="flex gap-1 mb-4 text-ira-warm-tan">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} />
              ))}
            </div>
            <p className="font-sans text-ira-deep/80 text-sm leading-relaxed mb-6 flex-1">&quot;{review.text}</p>
            <div className="flex items-center justify-between text-xs font-sans border-t border-ira-deep/5 pt-4 mt-auto">
              <div>
                <span className="font-medium text-ira-deep">{review.name}</span>
                <span className="text-ira-deep/50 block mt-0.5">{review.date}</span>
              </div>
              <div className="text-right">
                <span className="bg-ira-beige text-ira-deep px-2 py-0.5 rounded-sm mb-1 inline-block">{review.skinType}</span>
                <span className="text-ira-deep/50 block">{review.age}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
