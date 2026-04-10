// Adapter Pattern
// The adapter pattern is a structural design pattern that allows objects with incompatible interfaces to work together.
// The adapter acts as a bridge between two incompatible interfaces.
// The adapter pattern is used to convert the interface of a class into another interface that the client expects.

interface Client {
  retrieveData: () => void
}

class XMLLibrary  {
  getData = (data: number) => {
    return data + 1000;
  }
}

class JSONLibrary {
  consoleData = (data: string) => {
    console.log(`I am using json library ${data}`)
  }
}

class XMLToJSONAdapter extends XMLLibrary implements Client {
  jsonLibrary: JSONLibrary
  data: number
  constructor(jsonLib: JSONLibrary, data: number) {
    super()
    this.data = data
    this.jsonLibrary = jsonLib
  }
  retrieveData = () => {
    const xmldata = this.getData(this.data)
    const stringData = (xmldata - 1000).toString()
    this.jsonLibrary.consoleData(stringData);
  }
}


const data = 22
const xmlData = new XMLLibrary().getData(data)
const json = new JSONLibrary();
const client = new XMLToJSONAdapter(json, data)
client.retrieveData()
console.log(xmlData)
