export default function Page({ params }: { params: { slug: string} }) {
  return <h1>post slag : {params.slug}</h1>;
}
