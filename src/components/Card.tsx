type CardProps = {
  title: string
  description: string
}

export function Card({ title, description }: CardProps) {
  return (
    <div className="bg-neutral-800 p-6 rounded-lg shadow hover:shadow-xl transition-transform duration-300 hover:scale-105">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  )
}
