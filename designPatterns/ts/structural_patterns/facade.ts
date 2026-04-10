// facade pattern is used to provide a simpler interface for complex software
// for example we are uploading a file in using a 3rd party software
// usually this software provides a lot of functions to upload a file
// So upload a file we need to use all this functions which make our applicaiton
// tightly coupled to this software, thus here comes the facade pattern

// class CloudService {
//   abstract isLoggedIn(): boolean {
//     // Checks if the user is logged in
//   }

//   public logIn(): void {
//     // Logs the user in
//   }

//   public convertFile(file: string): string {
//     // Converts the file to a format that the cloud provider accepts
//   }

//   public uploadFile(file: string): void {
//     // Uploads the file to the cloud provider
//   }

//   public getFileLink(file: string): string {
//     // Returns the link to the uploaded file
//   }
// }

class CloudService {
  isLoggedIn() {
    return false;
  }

  logIn() {
    console.log("logged in");
  }

  convertFile(file: string) {
    console.log("file converted", file);
    return file;
  }

  uploadFile(_file: string) {
    console.log("file uploaded");
  }

  getFileLink(_: string) {
    console.log("file link");
  }
}

class ClouseServiceFacade {
  private service: CloudService;

  constructor() {
    this.service = new CloudService();
  }

  uploadAFile(file: string) {
    if (!this.service.isLoggedIn()) {
      this.service.logIn();
    }

    const convertedFile = this.service.convertFile(file);
    this.service.uploadFile(convertedFile);

    return this.service.getFileLink(convertedFile);
  }
}
