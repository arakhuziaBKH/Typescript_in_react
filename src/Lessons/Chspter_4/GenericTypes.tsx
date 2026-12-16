// Generic Interfaces
    // structure 
       interface Container <T>{
         value: T
       } 
    // Usage
        const numContainer: Container<number> = {
          value: 200
        }
        const strContainer: Container<string> = {
          value: "hello world"
        }


    // Generic Interface for repositories
        interface Repository<T> {
          getAll(): T[],
          
          getById(id: number): T | undefined,
          
          create(item: T): T,
          
          update(id: number, item: T): T,
          
          delete(id: number): boolean
        }

        type User = {
          id: number;
          name: string;
          email?: string
        }
        type Product = {
          id: number;
          name: string;
          price: number
        }

       type UserRepository = Repository<User> ; 
       type ProductRepository = Repository<Product>;

        const userRepository: Repository<User> ={
          getAll(): []{
            return []
          },

          getById(id){
            return undefined
          },

          create(user){
            return user
          },

          update(id,user){
            return user
          },

          delete(id){
            return true
          }
        }

    // Multiple Generic in Interface
        interface KeyValueFairs <Tkey, Tvalue> {
          Tkey: string,
          Tvalue: string
        }


// *** Generic Types in advanced level ***
  // Generic default Parameters
    interface ApiResponce<T = string> {
      data: T,
      success: boolean
    }
    const response1: ApiResponce = {
      data: "hello",
        success: true
    }

  // Generic types with multiple optional PropertyKey
    interface ApiResult<TData, TError =  string,TMeta = null> {
      data: TData,
      error: TError,
      meta: TMeta
    }

type UserResult = ApiResult<User> ;



// Generic Classes
  class Storage<T> {
  private value: T;

  constructor(value: T) {
    this.value = value;
  }

  getValue(): T {
    return this.value;
  }

  setValue(value: T): void {
    this.value = value;
  }
}

const numberStorage = new Storage<number>(100);
const stringStorage = new Storage<string>("Hello");

// Generic classes with multiple Parameters
    class KeyValueStore <TKey, TValue>{
        private key: TKey;
        private value: TValue;

        constructor(key: TKey, value: TValue){
            this.key = key ;
            this.value = value;
        }

        getValue():TKey{
            return this.key
        }

        setKey(key: TKey):void{
            this.key = key
        }
    }
    const userStore = new KeyValueStore<number, User>(
        1,
        {
            id: 1,
            name: "ali"
        }
    );


// Constraint Eith generic classes 
    interface Entity {
        id: number
    }

class Repository<T extends Entity> {
    private items: T[] = [];

    add(item: T): T[] {
        return [
            ...this.items,
            item
        ]
    }

    getById(id:  number): T | undefined {
        return this.items.find((item) => item.id == id)
    }

    getAll(): T[]{
        return this.items
    }
}

type Usr = {
    id: number,
    name: string
}

const usrRepository = new Repository<Usr>();
usrRepository.add({id: 1, name: "Ali"})