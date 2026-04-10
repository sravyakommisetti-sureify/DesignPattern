// Proxy pattern
//  Its a structural design pattern that provides an object that acts as a substitute for a real service object used by a client.

// There are many types of proxies like remote proxy, virtual proxy, protection proxy, caching proxy etc.

// Virtual proxy is used for lazy initializaiton, so if we know the object takes long time to initializem we can use virtual proxy

class RealObject {
  private data: string | undefined = undefined;
  constructor() {
    console.log("Real object create (but data not loaded)");
  }

  public fetchData = () => {
    if (!this.data) {
      this.data = this.retreiveData();
    }
    return this.data;
  };

  private retreiveData = () => {
    return Math.random().toString();
  };
}

class ProxyRealObject {
  private realObject: RealObject | undefined = undefined;

  public fetchData = () => {
    if (!this.realObject) {
      this.realObject = new RealObject();
    }
    return this.realObject.fetchData();
  };
}

const data = new ProxyRealObject();

// So we cached the response, so whenever call or whereever we call this fetchData it will return same value.
console.log(data.fetchData(), "************", data.fetchData());

interface Request {
  readonly method: "GET" | "POST";
  readonly URL: string;
  readonly headers: Record<string, string>;
}

interface Subject {
  request: (params: Request) => Promise<any>;
}

class HttpAPIRequest implements Subject {
  request = (params: Request) => {
    return fetch(...params, params.URL).then((data) => data.json());
  };
}
