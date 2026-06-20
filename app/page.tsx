import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen bg-white p-8">
      <main className="max-w-6xl mx-auto space-y-12">
        {/* Hero Section */}
        <section className="space-y-6">
          <h1 className="text-6xl font-bold text-black border-b-[5px] border-black pb-4 inline-block">
            Neobrutalism Portfolio
          </h1>
          <p className="text-xl text-black max-w-2xl">
            A bold, brutalist design system built with Next.js, shadcn/ui, and Tailwind CSS.
            Features thick borders, bright colors, and offset shadows.
          </p>
        </section>

        {/* Buttons Section */}
        <section className="space-y-6">
          <h2 className="text-4xl font-bold text-black">Button Components</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="default">Yellow Button</Button>
            <Button variant="pink">Pink Button</Button>
            <Button variant="blue">Blue Button</Button>
            <Button variant="green">Green Button</Button>
            <Button variant="outline">Outline Button</Button>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button variant="default" size="sm">Small</Button>
            <Button variant="pink" size="default">Default</Button>
            <Button variant="blue" size="lg">Large</Button>
          </div>
        </section>

        {/* Cards Section */}
        <section className="space-y-6">
          <h2 className="text-4xl font-bold text-black">Card Components</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card variant="yellow">
              <CardHeader>
                <CardTitle>Yellow Card</CardTitle>
                <CardDescription>Bold and bright design</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-black">This card features the signature neobrutalism style with thick borders and offset shadows.</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" size="sm">Learn More</Button>
              </CardFooter>
            </Card>

            <Card variant="pink">
              <CardHeader>
                <CardTitle className="text-white">Pink Card</CardTitle>
                <CardDescription className="text-white">Vibrant and eye-catching</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-white">Sharp corners, bold borders, and saturated colors define this aesthetic.</p>
              </CardContent>
              <CardFooter>
                <Button variant="default" size="sm">Explore</Button>
              </CardFooter>
            </Card>

            <Card variant="blue">
              <CardHeader>
                <CardTitle className="text-white">Blue Card</CardTitle>
                <CardDescription className="text-white">Cool and modern</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-white">The offset shadow creates a 3D effect that's playful yet functional.</p>
              </CardContent>
              <CardFooter>
                <Button variant="green" size="sm">View More</Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="space-y-6">
          <h2 className="text-4xl font-bold text-black">Tech Stack</h2>
          <Card variant="default">
            <CardContent className="pt-6">
              <ul className="space-y-2 text-lg">
                <li className="flex items-center gap-2">
                  <span className="font-bold">•</span> Next.js 16.2.9 with App Router
                </li>
                <li className="flex items-center gap-2">
                  <span className="font-bold">•</span> TypeScript for type safety
                </li>
                <li className="flex items-center gap-2">
                  <span className="font-bold">•</span> Tailwind CSS v4 for styling
                </li>
                <li className="flex items-center gap-2">
                  <span className="font-bold">•</span> shadcn/ui components
                </li>
                <li className="flex items-center gap-2">
                  <span className="font-bold">•</span> Neobrutalism design system
                </li>
              </ul>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
