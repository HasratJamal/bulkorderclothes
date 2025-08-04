document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
  
    const name = document.getElementById('name').value;
    const quantity = document.getElementById('quantity').value;
  
    if (quantity < 50) {
      alert("Minimum order quantity is 50.");
      return;
    }
  
    const confirmation = document.getElementById('confirmation');
    confirmation.style.display = 'block';
    confirmation.innerText = `Thank you, ${name}. Your order has been received!`;
  
    this.reset();
  });
  