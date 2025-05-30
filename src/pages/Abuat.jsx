import React from "react";
import "./Abuat.css"; // Import the CSS file

function Abuat() {
  return (
    <div className='about-container'>
      <header className='about-header'>
        <h1>About Our Barcode Ordering App</h1>
      </header>
      <main className='about-content'>
        <section className='introduction'>
          <h2>Welcome!</h2>
          <p>
            This application is designed to make your shopping experience faster
            and more convenient. By simply scanning the barcode of a product,
            you can quickly add it to your cart without having to manually
            search or browse.
          </p>
        </section>

        <section className='features'>
          <h2>Key Features</h2>
          <ul>
            <li>
              Effortlessly add products to your cart by scanning barcodes.
            </li>
            <li>Seamless integration with our existing product catalog.</li>
            <li>Real-time updates to your shopping cart.</li>
            {/* Add more features as needed */}
          </ul>
        </section>

        <section className='how-to-use'>
          <h2>How to Use</h2>
          <ol>
            <li>Navigate to the "Scan" page.</li>
            <li>
              Grant the application permission to access your device's camera.
            </li>
            <li>
              Point your camera at the barcode of the product you wish to add.
            </li>
            <li>The product will automatically be added to your cart.</li>
            <li>Review your cart and proceed to checkout.</li>
          </ol>
        </section>

        <section className='contact'>
          <h2>Contact Us</h2>
          <p>
            If you have any questions or feedback, please don't hesitate to{" "}
            <a href='mailto:support@example.com'>contact us</a>.
          </p>
        </section>
      </main>
      <footer className='about-footer'>
        <p>
          &copy; {new Date().getFullYear()} Your Company Name. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
}

export default Abuat;
