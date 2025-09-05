import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MORE_PRODUCTS } from "@/constants"

export default function RelatedProducts() {
  return (
    <div className="bg-gray-50 min-h-screen p-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        More Products
      </h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {MORE_PRODUCTS.map((product) => (
          <Card
            key={product.id}
            className="hover:shadow-lg transition-shadow cursor-pointer"
          >
            <CardHeader className="p-3">
              <div className="w-full h-56 flex items-center justify-center bg-white border rounded-md">
                <img
                  src={product.imageUrl}
                  alt={product.productName}
                  className="max-h-52 object-contain"
                />
              </div>
            </CardHeader>

            <CardContent className="p-4 space-y-2">
              <CardTitle className="text-base font-semibold text-gray-800 truncate">
                {product.productName}
              </CardTitle>
              <p className="text-lg font-bold text-green-700">
                ₹{product.price.toLocaleString()}
              </p>

              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-2">
                View Details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
