# PowerShell script to create Excel test plan

try {
    $excel = New-Object -ComObject Excel.Application
    $excel.Visible = $false
} catch {
    Write-Host "Excel is not installed on this system" -ForegroundColor Red
    exit 1
}

$workbook = $excel.Workbooks.Add()
$worksheet = $workbook.Worksheets.Item(1)
$worksheet.Name = "86d2yyf8w"

$worksheet.Columns.Item(1).ColumnWidth = 5
$worksheet.Columns.Item(2).ColumnWidth = 25
$worksheet.Columns.Item(3).ColumnWidth = 50
$worksheet.Columns.Item(4).ColumnWidth = 50
$worksheet.Columns.Item(5).ColumnWidth = 35

$worksheet.Range("A1:E1").Merge()
$worksheet.Range("A1").Value2 = "Login Test Scenarios - Sauce Demo (https://saucedemo.com)"
$worksheet.Range("A1").Font.Bold = $true
$worksheet.Range("A1").Font.Size = 14
$worksheet.Range("A1").HorizontalAlignment = -4108
$worksheet.Rows.Item(1).RowHeight = 30

$worksheet.Range("A2:E2").Merge()
$worksheet.Range("A2").Value2 = "Task ID: 86d2yyf8w | Date Created: $(Get-Date -Format yyyy-MM-dd) | Application: Sauce Labs Demo Store"
$worksheet.Range("A2").Font.Italic = $true
$worksheet.Range("A2").Font.Size = 10
$worksheet.Range("A2").HorizontalAlignment = -4131
$worksheet.Rows.Item(2).RowHeight = 20

$headers = @("#", "Test Case Title", "Test Steps", "Expected Result", "Test Data")
for ($col = 1; $col -le $headers.Count; $col++) {
    $cell = $worksheet.Cells.Item(4, $col)
    $cell.Value2 = $headers[$col - 1]
    $cell.Font.Bold = $true
    $cell.HorizontalAlignment = -4108
    $cell.VerticalAlignment = -4160
    $cell.WrapText = $true
    $cell.Borders.LineStyle = 1
}
$worksheet.Rows.Item(4).RowHeight = 25

$testScenarios = @(
    [pscustomobject]@{ num=1; title='TC001 - Successful Login with Valid Credentials'; steps='1. Navigate to https://saucedemo.com`n2. Enter username in the Username field`n3. Enter password in the Password field`n4. Click the Login button`n5. Verify the inventory page is loaded'; expected='Inventory page loads successfully`nURL changes to https://saucedemo.com/inventory.html`nProduct list is displayed`nNavigation menu is visible`nNo error messages are shown'; testdata='Username: standard_user`nPassword: secret_sauce' }
    [pscustomobject]@{ num=2; title='TC002 - Login with Invalid Username'; steps='1. Navigate to https://saucedemo.com`n2. Enter an invalid username`n3. Enter valid password`n4. Click the Login button`n5. Verify error message is displayed'; expected='Login fails`nUser remains on login page`nError message appears`nRed X icon next to username field`nRed X icon next to password field'; testdata='Username: invalid_user`nPassword: secret_sauce' }
    [pscustomobject]@{ num=3; title='TC003 - Login with Invalid Password'; steps='1. Navigate to https://saucedemo.com`n2. Enter valid username`n3. Enter an invalid password`n4. Click the Login button`n5. Verify error message is displayed'; expected='Login fails`nUser remains on login page`nError message appears`nRed X icon next to username field`nRed X icon next to password field'; testdata='Username: standard_user`nPassword: wrong_password' }
    [pscustomobject]@{ num=4; title='TC004 - Login with Locked Out Account'; steps='1. Navigate to https://saucedemo.com`n2. Enter locked_out_user in username field`n3. Enter secret_sauce in password field`n4. Click the Login button`n5. Verify account locked error message'; expected='Login fails with account lock message`nError message: Sorry, this user has been locked out.`nUser remains on login page`nRed validation indicators appear'; testdata='Username: locked_out_user`nPassword: secret_sauce' }
    [pscustomobject]@{ num=5; title='TC005 - Login with Empty Username Field'; steps='1. Navigate to https://saucedemo.com`n2. Leave username field empty`n3. Enter password in the Password field`n4. Click the Login button`n5. Verify error handling for empty username'; expected='Login fails or validation error appears`nUser remains on login page`nError message is displayed`nForm validation is triggered'; testdata='Username: [empty]`nPassword: secret_sauce' }
    [pscustomobject]@{ num=6; title='TC006 - Login with Empty Password Field'; steps='1. Navigate to https://saucedemo.com`n2. Enter valid username`n3. Leave password field empty`n4. Click the Login button`n5. Verify error handling for empty password'; expected='Login fails or validation error appears`nUser remains on login page`nError message is displayed`nForm validation is triggered'; testdata='Username: standard_user`nPassword: [empty]' }
    [pscustomobject]@{ num=7; title='TC007 - Verify Password Field Masking'; steps='1. Navigate to https://saucedemo.com`n2. Click in the Password field`n3. Enter password characters`n4. Verify password is masked/hidden`n5. Check that characters are not visible as plain text'; expected='Password field displays as dots or asterisks`nPlain text password is NOT visible`nPassword input is secure`nText appears masked as user types'; testdata='Password: secret_sauce (or any text)' }
    [pscustomobject]@{ num=8; title='TC008 - Verify Login Button Functionality'; steps='1. Navigate to https://saucedemo.com`n2. Observe the Login button`n3. Click the Login button with empty fields`n4. Click the Login button with valid credentials`n5. Verify button is clickable and functional'; expected='Login button is visible and enabled`nButton changes state on click`nButton submits form when clicked`nButton is properly styled and accessible'; testdata='N/A - UI validation test' }
    [pscustomobject]@{ num=9; title='TC009 - Verify Test User Information Display'; steps='1. Navigate to https://saucedemo.com`n2. Scroll down to see help section`n3. Verify accepted usernames are displayed`n4. Verify password information is displayed`n5. Confirm all test users are listed'; expected='All test users listed (standard_user, locked_out_user, problem_user, performance_glitch_user, error_user, visual_user)`nPassword: secret_sauce is displayed`nHelp section is clearly visible`nInformation is accurate'; testdata='N/A - UI validation test' }
    [pscustomobject]@{ num=10; title='TC010 - Verify Error Message Dismissal'; steps='1. Navigate to https://saucedemo.com`n2. Enter invalid credentials`n3. Click Login button`n4. Wait for error message to appear`n5. Click the X button to dismiss error'; expected='Error message appears with X button`nX button is clickable`nClicking X dismisses the error message`nForm fields remain populated`nUser can retry login'; testdata='Username: invalid_user`nPassword: wrong_password' }
    [pscustomobject]@{ num=11; title='TC011 - Test Problem User Account'; steps='1. Navigate to https://saucedemo.com`n2. Enter problem_user in username field`n3. Enter secret_sauce in password field`n4. Click Login button`n5. Observe user behavior and any issues'; expected='Login succeeds or shows expected issue`nIf login succeeds, verify problem_user behavior`nNote any UI inconsistencies`nUser can interact with the application'; testdata='Username: problem_user`nPassword: secret_sauce' }
    [pscustomobject]@{ num=12; title='TC012 - Test Performance Glitch User'; steps='1. Navigate to https://saucedemo.com`n2. Enter performance_glitch_user in username field`n3. Enter secret_sauce in password field`n4. Click Login button`n5. Monitor for performance issues'; expected='Login succeeds (may take longer)`nInventory page eventually loads`nAll elements render correctly`nPerformance delay is documented'; testdata='Username: performance_glitch_user`nPassword: secret_sauce' }
    [pscustomobject]@{ num=13; title='TC013 - Test Error User Account'; steps='1. Navigate to https://saucedemo.com`n2. Enter error_user in username field`n3. Enter secret_sauce in password field`n4. Click Login button`n5. Verify login behavior and error handling'; expected='Login succeeds or shows expected error`nApplication handles errors gracefully`nNo page crashes or JavaScript errors`nUser can interact with application'; testdata='Username: error_user`nPassword: secret_sauce' }
    [pscustomobject]@{ num=14; title='TC014 - Test Visual User Account'; steps='1. Navigate to https://saucedemo.com`n2. Enter visual_user in username field`n3. Enter secret_sauce in password field`n4. Click Login button`n5. Verify visual elements and rendering'; expected='Login succeeds`nInventory page loads with all visual elements`nImages display correctly or note visual differences`nLayout and styling are as expected'; testdata='Username: visual_user`nPassword: secret_sauce' }
    [pscustomobject]@{ num=15; title='TC015 - Verify Page Elements on Login Page'; steps='1. Navigate to https://saucedemo.com`n2. Verify page title/header`n3. Verify username input field exists`n4. Verify password input field exists`n5. Verify login button and help section exist'; expected='Page title: Swag Labs`nUsername textbox with label`nPassword textbox with label`nLogin button is visible and green`nHelp section with user info visible'; testdata='N/A - UI validation test' }
    [pscustomobject]@{ num=16; title='TC016 - Verify Successful Login Redirect'; steps='1. Navigate to https://saucedemo.com`n2. Enter standard_user credentials`n3. Click Login button`n4. Wait for page to load`n5. Verify URL and page content'; expected='URL changes to /inventory.html`nInventory page loads successfully`nProducts are displayed`nNavigation menu appears`nPage load is quick'; testdata='Username: standard_user`nPassword: secret_sauce' }
    [pscustomobject]@{ num=17; title='TC017 - Verify Form Field Validation Icons'; steps='1. Navigate to https://saucedemo.com`n2. Enter invalid credentials`n3. Click Login button`n4. Observe validation icons`n5. Verify red X icons appear on error fields'; expected='Red X icon appears next to username on error`nRed X icon appears next to password on error`nIcons are clearly visible`nIcons disappear when error is cleared'; testdata='Username: invalid_user`nPassword: wrong_password' }
    [pscustomobject]@{ num=18; title='TC018 - Verify Case Sensitivity of Credentials'; steps='1. Navigate to https://saucedemo.com`n2. Enter uppercase version of username`n3. Enter password`n4. Click Login button`n5. Verify if credentials are case-sensitive'; expected='Behavior is consistent and documented`nError message (if applicable) is clear`nExpected behavior matches requirements'; testdata='Username: STANDARD_USER or mixed case`nPassword: secret_sauce' }
    [pscustomobject]@{ num=19; title='TC019 - Verify Form Submission on Enter Key'; steps='1. Navigate to https://saucedemo.com`n2. Enter username and click in password field`n3. Enter password`n4. Press Enter key instead of clicking button`n5. Verify form is submitted'; expected='Form is submitted when Enter is pressed`nForm behaves same as button click`nKeyboard navigation works`nNo JavaScript errors'; testdata='Username: standard_user`nPassword: secret_sauce' }
    [pscustomobject]@{ num=20; title='TC020 - Verify Login Page Accessibility'; steps='1. Navigate to https://saucedemo.com`n2. Verify form fields are keyboard accessible`n3. Check for ARIA labels`n4. Verify focus order is logical`n5. Test with Tab key navigation'; expected='Form elements are keyboard accessible`nTab order is logical`nFocus indicators are visible`nScreen reader support present`nARIA labels accessible'; testdata='N/A - Accessibility test' }
)

$currentRow = 5
foreach ($scenario in $testScenarios) {
    $worksheet.Cells.Item($currentRow, 1).Value2 = $scenario.num
    $worksheet.Cells.Item($currentRow, 2).Value2 = $scenario.title
    $worksheet.Cells.Item($currentRow, 3).Value2 = $scenario.steps
    $worksheet.Cells.Item($currentRow, 4).Value2 = $scenario.expected
    $worksheet.Cells.Item($currentRow, 5).Value2 = $scenario.testdata
    
    for ($col = 1; $col -le 5; $col++) {
        $cell = $worksheet.Cells.Item($currentRow, $col)
        $cell.WrapText = $true
        $cell.VerticalAlignment = -4160
        $cell.Borders.LineStyle = 1
    }

    $worksheet.Rows.Item($currentRow).RowHeight = 70
    $currentRow++
}

$outputPath = "C:\Users\Coder_Radhika\Test_Scenarios.xlsx"
$workbook.SaveAs($outputPath)
$workbook.Close($false)
$excel.Quit()

[System.Runtime.InteropServices.Marshal]::ReleaseComObject($worksheet) | Out-Null
[System.Runtime.InteropServices.Marshal]::ReleaseComObject($workbook) | Out-Null
[System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel) | Out-Null

Write-Host "Excel file created successfully: $outputPath"
