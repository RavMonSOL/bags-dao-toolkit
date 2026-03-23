export default function Hero() {
  return (
    <section className="text-center py-16">
      <h2 className="text-4xl font-bold mb-4">
        Build Governance for Bags.fm Communities
      </h2>
      <p className="text-gray-400 max-w-2xl mx-auto mb-8">
        Create a DAO, submit proposals, and coordinate with your community.
        Collectively claim profiles and govern creator dividends.
      </p>
      <div className="flex justify-center space-x-4">
        <div className="bg-gray-800 p-6 rounded-lg max-w-sm">
          <h3 className="text-xl font-semibold mb-2">✨ Features</h3>
          <ul className="text-left text-gray-300 space-y-1">
            <li>• Token-weighted voting</li>
            <li>• Proposal lifecycle</li>
            <li>• Treasury execution</li>
            <li>• Bags.fm integration</li>
          </ul>
        </div>
      </div>
    </section>
  )
}