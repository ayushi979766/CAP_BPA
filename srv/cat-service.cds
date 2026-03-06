using my.Entities as my from '../db/schema';

service CatalogService {
    @readonly entity Books as projection on my.Books;
    entity Employee as projection on my.Employee;

    entity BPA @cds.persistence.skip {
        key instance : String;
    }
}
