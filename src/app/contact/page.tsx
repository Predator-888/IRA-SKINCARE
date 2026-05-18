import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Contact Us | IRA SKINCARE",
  description: "Get in touch with the IRA Skincare team.",
};

export default function ContactPage() {
  return (
    <div className="bg-ira-cream min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-display text-ira-deep mb-4 text-center">Get in Touch</h1>
        <p className="text-center font-sans text-ira-deep/70 mb-12">
          Have a question about your routine? Our skincare experts are here to help.
        </p>

        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-ira-deep/5">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-sans text-ira-deep mb-2">Name</label>
                <input type="text" className="w-full bg-ira-cream border border-ira-deep/10 rounded-lg px-4 py-3 text-ira-deep focus:outline-none focus:border-ira-deep/30" />
              </div>
              <div>
                <label className="block text-sm font-sans text-ira-deep mb-2">Email</label>
                <input type="email" className="w-full bg-ira-cream border border-ira-deep/10 rounded-lg px-4 py-3 text-ira-deep focus:outline-none focus:border-ira-deep/30" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-sans text-ira-deep mb-2">Message</label>
              <textarea rows={6} className="w-full bg-ira-cream border border-ira-deep/10 rounded-lg px-4 py-3 text-ira-deep focus:outline-none focus:border-ira-deep/30"></textarea>
            </div>
            <Button variant="primary" size="lg" className="w-full text-center items-center justify-center">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
