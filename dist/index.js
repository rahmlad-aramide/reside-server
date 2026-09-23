import { AppDataSource } from "./data-source.js";
AppDataSource.initialize()
    .then(() => {
    console.log("TypeORM DataSource initialized");
})
    .catch((error) => console.log(error));
//# sourceMappingURL=index.js.map