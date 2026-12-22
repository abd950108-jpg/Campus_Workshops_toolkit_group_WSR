# Microsoft Access build guide

This guide describes how to create the Access database using the supplied workshop import file. Complete the steps in Microsoft Access and save the database as `P1_Workshops.accdb`.

## 1. Create the database
1. Open Microsoft Access and choose **Blank database**.
2. Name the file `P1_Workshops.accdb`.
3. Save it in the project's `access` folder.

## 2. Create the Workshops table
Choose **Create → Table Design** and add these fields:

| Field | Data type | Notes |
|---|---|---|
| ID | Short Text | Set as the primary key. |
| Title | Short Text | Workshop title. |
| Category | Short Text | Web, Data or AI. |
| Fee | Currency | Fee in PKR. |
| Capacity | Number (Integer) | Total places. |
| Booked | Number (Integer) | Number of places already booked. |

Save the table as `Workshops`.

## 3. Import the records
1. Choose **External Data → New Data Source → From File → Text File**.
2. Select `Workshops_import.csv` from this folder.
3. Append the records to the existing `Workshops` table.
4. Confirm that the first row contains field names and that six records are imported.

## 4. Create the available Web workshops query
Create a query in SQL View, paste the SQL below and save it as `qryWebAvailable`.

```sql
SELECT ID, Title, Category, Fee, Capacity, Booked,
       [Capacity]-[Booked] AS Available
FROM Workshops
WHERE Category="Web" AND Capacity>Booked
ORDER BY Fee ASC;
```

The expected records are W1 and W3, in ascending fee order. W2 is excluded because it is sold out.

## 5. Create a form and report
- Use **Form Wizard** with the `Workshops` table and include all fields. Save as `frmWorkshopEntry`.
- Use **Report Wizard** with `qryWebAvailable` and include the query fields. Save as `rptWebAvailable`.

## 6. Capture genuine evidence
Take screenshots of the table design, query result, form and report after creating and checking them. Save the screenshots in the project's `evidence` folder.
