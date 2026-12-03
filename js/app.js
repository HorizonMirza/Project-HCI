document.addEventListener('alpine:init', () => {
    Alpine.data('products', () => ({
        items: [
            {id: 1, name: 'Espresso', img: 'menu1.png', price: 25000},
            {id: 2, name: 'Frappe', img: 'menu2.png', price: 40000},
            {id: 3, name: 'Brewed', img: 'menu3.png', price: 30000},
            {id: 4, name: 'Bread', img: 'menu4.png', price: 20000},
            {id: 5, name: 'Americano', img: 'menu5.png', price: 20000},
            {id: 6, name: 'Cappuccino', img: 'menu6.png', price: 30000},
            {id: 7, name: 'Frui Tea', img: 'menu7.png', price: 20000},
            {id: 8, name: 'Smoothie', img: 'menu8.png', price: 45000},
            {id: 9, name: 'Mojito', img: 'menu9.png', price: 15000},
            {id: 10, name: 'Macchiato', img: 'menu10.png', price: 30000},
            {id: 11, name: 'Fresh Milk', img: 'menu11.png', price: 10000},
            {id: 12, name: 'Cocktail', img: 'menu12.png', price: 70000}
        ],

    }));
        Alpine.store('cart', {
            items: [],
            total: 0,
            quantity: 0,
            add(newItem){
                // Cek apakah ada barang yang sama
                const cartItem = this.items.find((item) => item.id === newItem.id);
                // Jika belum ada
                if(!cartItem){
                    this.items.push({...newItem, quantity: 1, total: newItem.price });
                    this.quantity++;
                    this.total += newItem.price;
                }
                else{
                    // Jika barang sudah ada,barang beda/sama
                    this.items = this.items.map((item) => {
                        if(item.id !== newItem.id){
                            return item;
                        }
                        else{
                            item.quantity++;
                            item.total = item.price * item.quantity;
                            this.quantity++;
                            this.total += item.price;
                            return item;
                        }
                    })
                }
            },
            remove(id){
                const cartItem = this.items.find((item) => item.id === id);
                if(cartItem.quantity > 1){
                    this.items =this.items.map((item) => {
                        if(item.id !== id){
                            return item;
                        } else{
                            item.quantity--;
                            item.total = item.price * item.quantity;
                            this.quantity--;
                            this.total -= item.price;
                            return item;
                        }
                    })
                }
                else if(cartItem.quantity === 1){
                    this.items = this.items.filter((item) => item.id !== id);
                    this.quantity--;
                    this.total -= cartItem.price;
                }
            }
        })
});

// konversi ke rupiah
const rupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(number);
}