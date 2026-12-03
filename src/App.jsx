
import React, { useEffect, useState } from "react";
import Handlebars from "handlebars";
import "./App.css";

// 1. Register custom Handlebars helper
Handlebars.registerHelper("formatCurrency", function (price) {
  return "$" + Number(price).toFixed(2);
});

// 2. Create Handlebars template
const productTemplate = `
  <div class="product-card">

    <h2>{{title}}</h2>

    <p class="price">
      Price: {{formatCurrency price}}
    </p>

    <p class="discount">
      Discount: {{discountPercentage}}%
    </p>

    <h3>Product Tags</h3>

    <div class="tags">
      {{#each tags}}
        <span class="{{#if @first}}first-tag{{else}}tag{{/if}}">
          {{this}}
        </span>
      {{/each}}
    </div>

  </div>
`;

// 3. Compile Handlebars template
const compiledTemplate = Handlebars.compile(productTemplate);

// 4. React component
function App() {

  // 5. Create state variables
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 6. Fetch API data
  useEffect(() => {
    let ignore = false;

    async function fetchProduct() {
      try {
        const response = await fetch(
          "https://dummyjson.com/products/1"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch product data");
        }

        const data = await response.json();

        if (!ignore) {
          setProduct(data);
        }

      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }

      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => {
      ignore = true;
    };

  }, []);

  // 7. Loading state
  if (loading) {
    return (
      <div className="loading">
        <h2>Loading Product...</h2>
      </div>
    );
  }

  // 8. Error state
  if (error) {
    return (
      <div className="error">
        <h2>Error: {error}</h2>
      </div>
    );
  }

  // 9. Check product data
  if (!product) {
    return <h2>No product found.</h2>;
  }

  // 10. Display product using Handlebars
  return (
    <div className="container">

      <h1>Product Information</h1>

      <div
        dangerouslySetInnerHTML={{
          __html: compiledTemplate(product)
        }}
      />

      <p className="footer">
        Data fetched from DummyJSON API
      </p>

    </div>
  );
}

export default App;
