class Product{

    #name;
    #price;

    constructor(builder){
        this.#name = builder.name;
        if(builder.price>0) this.#price = builder.price;
        else return {};
    }

    displayProduct(){
        console.log(`Product Name : ${this.#name}  Product Price : ${this.#price}`)
    }

    static get builder(){
        class builder{

            constructor(){
                this.name = "";
                this.price = 0;
            }

            setName(Name){
                this.name = Name;
                return this;
            }

            setPrice(Price){
                this.price = Price;
                return this;
            }

            build(){
                return new Product(this);
            }

        }

        return builder;
    }

}


const p1 = new Product.builder().setName("Vivo T4X").setPrice(15000).build().displayProduct();


