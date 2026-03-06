namespace my.Entities;
using managed from '@sap/cds/common';

entity Books {
  key ID    : Integer;
      title : String;
      stock : Integer;
}

entity Employee: managed{
    Key Employee_ID : String;
    Employee_Name : String;
    Contact : Integer;
    Email : String;
    Address : String;
}
