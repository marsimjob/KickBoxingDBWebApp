USE KickBoxingClubDB;
GO

-- Visar alla konton med Member ID status (3)
SELECT
a.AccountID AS AccountID,
u.FirstName + ' ' + u.LastName AS [Member Name],
r.Title AS [Rank]
FROM [Account] a         
JOIN [User] u ON a.UserID = u.UserID 
JOIN [Role] r ON a.RoleID = r.RoleID 
WHERE a.RoleID = 3;     

-- Räknar ut totala insättning av alla fakturor
SELECT 
SUM(pl.Amount) AS Revenue,
COUNT(i.InvoiceID) AS [Number of Invoices]
FROM Invoice i
JOIN MembershipPlan mp ON i.MembershipPlanID = mp.MembershipPlanID
JOIN PriceList pl ON mp.PriceID = pl.PriceID;

-- Visa upp totala träningar av en tränare
SELECT
    s.TrainerID AS TrainerID,
    u.FirstName + ' ' + u.LastName AS TrainerName,
    COUNT(*) AS [Sessions]
FROM [Session] s
JOIN Account a ON s.TrainerID = a.AccountID
JOIN [User] u ON  a.UserID = u.UserID
GROUP BY
    s.TrainerID,
    u.FirstName,
    u.LastName;

-- Visa alla sessioner med en viss tränare
 SELECT
 s.Focus AS Info,
 s.StartTime AS Starts,
 u.FirstName + ' ' + u.LastName AS Trainer
 FROM [Session] s
 JOIN Account a ON s.TrainerID = a.AccountID
JOIN [User] u ON  a.UserID = u.UserID
 WHERE u.FirstName = 'Liam';