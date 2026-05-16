import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from datetime import datetime

# Create a workbook and select active sheet
wb = openpyxl.Workbook()
ws = wb.active
ws.title = "86d2yyf8w"

# Define styles
header_fill = PatternFill(start_color="366092", end_color="366092", fill_type="solid")
header_font = Font(bold=True, color="FFFFFF", size=12)
title_fill = PatternFill(start_color="D9E1F2", end_color="D9E1F2", fill_type="solid")
title_font = Font(bold=True, size=11)
border = Border(
    left=Side(style='thin'),
    right=Side(style='thin'),
    top=Side(style='thin'),
    bottom=Side(style='thin')
)

# Set column widths
ws.column_dimensions['A'].width = 5
ws.column_dimensions['B'].width = 25
ws.column_dimensions['C'].width = 50
ws.column_dimensions['D'].width = 50
ws.column_dimensions['E'].width = 35

# Add title row
ws.merge_cells('A1:E1')
title_cell = ws['A1']
title_cell.value = "Login Test Scenarios - Sauce Demo (https://saucedemo.com)"
title_cell.font = Font(bold=True, size=14, color="FFFFFF")
title_cell.fill = PatternFill(start_color="203864", end_color="203864", fill_type="solid")
title_cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
ws.row_dimensions[1].height = 30

# Add metadata row
ws.merge_cells('A2:E2')
metadata_cell = ws['A2']
metadata_cell.value = f"Task ID: 86d2yyf8w | Date Created: {datetime.now().strftime('%Y-%m-%d')} | Application: Sauce Labs Demo Store"
metadata_cell.font = Font(size=10, italic=True)
metadata_cell.alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)
ws.row_dimensions[2].height = 20

# Add headers
headers = ["#", "Test Case Title", "Test Steps", "Expected Result", "Test Data"]
for col, header in enumerate(headers, start=1):
    cell = ws.cell(row=4, column=col)
    cell.value = header
    cell.font = header_font
    cell.fill = header_fill
    cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    cell.border = border
ws.row_dimensions[4].height = 25

# Define test scenarios
test_scenarios = [
    {
        "num": 1,
        "title": "TC001 - Successful Login with Valid Credentials",
        "steps": """1. Navigate to https://saucedemo.com
2. Enter username in the Username field
3. Enter password in the Password field
4. Click the Login button
5. Verify the inventory page is loaded""",
        "expected": """✓ Inventory page loads successfully
✓ URL changes to https://saucedemo.com/inventory.html
✓ Product list is displayed
✓ Navigation menu is visible
✓ No error messages are shown""",
        "test_data": """Username: standard_user
Password: secret_sauce"""
    },
    {
        "num": 2,
        "title": "TC002 - Login with Invalid Username",
        "steps": """1. Navigate to https://saucedemo.com
2. Enter an invalid username (e.g., invalid_user)
3. Enter valid password (secret_sauce)
4. Click the Login button
5. Verify error message is displayed""",
        "expected": """✓ Login fails
✓ User remains on login page
✓ Error message: "Epic sadface: Username and password do not match any user in this service"
✓ Red X icon appears next to username field
✓ Red X icon appears next to password field""",
        "test_data": """Username: invalid_user
Password: secret_sauce"""
    },
    {
        "num": 3,
        "title": "TC003 - Login with Invalid Password",
        "steps": """1. Navigate to https://saucedemo.com
2. Enter valid username (standard_user)
3. Enter an invalid password (e.g., wrong_password)
4. Click the Login button
5. Verify error message is displayed""",
        "expected": """✓ Login fails
✓ User remains on login page
✓ Error message: "Epic sadface: Username and password do not match any user in this service"
✓ Red X icon appears next to username field
✓ Red X icon appears next to password field""",
        "test_data": """Username: standard_user
Password: wrong_password"""
    },
    {
        "num": 4,
        "title": "TC004 - Login with Locked Out Account",
        "steps": """1. Navigate to https://saucedemo.com
2. Enter locked_out_user in username field
3. Enter secret_sauce in password field
4. Click the Login button
5. Verify account locked error message""",
        "expected": """✓ Login fails with specific account lock message
✓ User remains on login page
✓ Error message: "Epic sadface: Sorry, this user has been locked out."
✓ Red X icon appears next to username field
✓ Red X icon appears next to password field""",
        "test_data": """Username: locked_out_user
Password: secret_sauce"""
    },
    {
        "num": 5,
        "title": "TC005 - Login with Empty Username Field",
        "steps": """1. Navigate to https://saucedemo.com
2. Leave username field empty
3. Enter password in the Password field
4. Click the Login button
5. Verify error handling for empty username""",
        "expected": """✓ Login fails or validation error appears
✓ User remains on login page
✓ Error message is displayed (browser validation or app validation)
✓ Password field may have red X icon""",
        "test_data": """Username: [empty]
Password: secret_sauce"""
    },
    {
        "num": 6,
        "title": "TC006 - Login with Empty Password Field",
        "steps": """1. Navigate to https://saucedemo.com
2. Enter valid username (standard_user)
3. Leave password field empty
4. Click the Login button
5. Verify error handling for empty password""",
        "expected": """✓ Login fails or validation error appears
✓ User remains on login page
✓ Error message is displayed
✓ Username field may have red X icon""",
        "test_data": """Username: standard_user
Password: [empty]"""
    },
    {
        "num": 7,
        "title": "TC007 - Login with Both Fields Empty",
        "steps": """1. Navigate to https://saucedemo.com
2. Leave both username and password fields empty
3. Click the Login button
4. Verify error handling for empty fields""",
        "expected": """✓ Login fails with validation error
✓ User remains on login page
✓ Error message is displayed
✓ Form validation is triggered""",
        "test_data": """Username: [empty]
Password: [empty]"""
    },
    {
        "num": 8,
        "title": "TC008 - Verify Password Field Masking",
        "steps": """1. Navigate to https://saucedemo.com
2. Click in the Password field
3. Enter password characters
4. Verify password is masked/hidden
5. Check that characters are not visible as plain text""",
        "expected": """✓ Password field displays as dots or asterisks (•••••••)
✓ Plain text password is NOT visible
✓ Password input is secure
✓ Text appears masked as user types""",
        "test_data": """Password: secret_sauce (or any text)"""
    },
    {
        "num": 9,
        "title": "TC009 - Verify Login Button Functionality",
        "steps": """1. Navigate to https://saucedemo.com
2. Observe the Login button
3. Click the Login button with empty fields
4. Click the Login button with valid credentials
5. Verify button is clickable and functional""",
        "expected": """✓ Login button is visible and enabled
✓ Button changes state on click (visual feedback)
✓ Button submits form when clicked
✓ Button is properly styled and accessible""",
        "test_data": """N/A - UI validation test"""
    },
    {
        "num": 10,
        "title": "TC010 - Verify Test User Information Display",
        "steps": """1. Navigate to https://saucedemo.com
2. Scroll down to see help section
3. Verify accepted usernames are displayed
4. Verify password information is displayed
5. Confirm all test users are listed""",
        "expected": """✓ "Accepted usernames are:" section is visible
✓ All test users are listed:
  - standard_user
  - locked_out_user
  - problem_user
  - performance_glitch_user
  - error_user
  - visual_user
✓ "Password for all users: secret_sauce" is visible""",
        "test_data": """N/A - UI validation test"""
    },
    {
        "num": 11,
        "title": "TC011 - Verify Error Message Dismissal",
        "steps": """1. Navigate to https://saucedemo.com
2. Enter invalid credentials
3. Click Login button
4. Wait for error message to appear
5. Click the X button to dismiss error message
6. Verify error message is dismissed""",
        "expected": """✓ Error message appears with X button
✓ X button is clickable
✓ Clicking X dismisses the error message
✓ Form fields remain populated
✓ User can retry login without clearing fields manually""",
        "test_data": """Username: invalid_user
Password: wrong_password"""
    },
    {
        "num": 12,
        "title": "TC012 - Test Problem User Account",
        "steps": """1. Navigate to https://saucedemo.com
2. Enter problem_user in username field
3. Enter secret_sauce in password field
4. Click Login button
5. Observe user behavior and any issues
6. Navigate inventory page and verify functionality""",
        "expected": """✓ Login succeeds or shows expected issue
✓ If login succeeds, verify problem_user has specific behavior
✓ Note any UI inconsistencies or issues specific to this user
✓ User can interact with the application""",
        "test_data": """Username: problem_user
Password: secret_sauce"""
    },
    {
        "num": 13,
        "title": "TC013 - Test Performance Glitch User",
        "steps": """1. Navigate to https://saucedemo.com
2. Enter performance_glitch_user in username field
3. Enter secret_sauce in password field
4. Click Login button
5. Monitor for slowness or performance issues
6. Verify page loads despite performance issues""",
        "expected": """✓ Login succeeds (may take longer)
✓ Inventory page eventually loads
✓ All elements render correctly
✓ Performance delay is documented (if applicable)""",
        "test_data": """Username: performance_glitch_user
Password: secret_sauce"""
    },
    {
        "num": 14,
        "title": "TC014 - Test Error User Account",
        "steps": """1. Navigate to https://saucedemo.com
2. Enter error_user in username field
3. Enter secret_sauce in password field
4. Click Login button
5. Verify login behavior
6. Check for error handling specific to this user""",
        "expected": """✓ Login succeeds or shows expected error
✓ Application handles errors gracefully
✓ No page crashes or JavaScript errors
✓ User can interact with application or error is informative""",
        "test_data": """Username: error_user
Password: secret_sauce"""
    },
    {
        "num": 15,
        "title": "TC015 - Test Visual User Account",
        "steps": """1. Navigate to https://saucedemo.com
2. Enter visual_user in username field
3. Enter secret_sauce in password field
4. Click Login button
5. Verify visual elements and rendering
6. Check for any visual issues or differences""",
        "expected": """✓ Login succeeds
✓ Inventory page loads with all visual elements
✓ Images display correctly or note visual differences
✓ Layout and styling are as expected or document differences""",
        "test_data": """Username: visual_user
Password: secret_sauce"""
    },
    {
        "num": 16,
        "title": "TC016 - Verify Page Elements on Login Page",
        "steps": """1. Navigate to https://saucedemo.com
2. Verify page title/header
3. Verify username input field exists
4. Verify password input field exists
5. Verify login button exists
6. Verify help section with user info exists""",
        "expected": """✓ Page title: "Swag Labs"
✓ Username textbox with label
✓ Password textbox with label
✓ Login button is visible and green
✓ Help section with test user information
✓ All elements are properly aligned and visible""",
        "test_data": """N/A - UI validation test"""
    },
    {
        "num": 17,
        "title": "TC017 - Verify Successful Login Redirect",
        "steps": """1. Navigate to https://saucedemo.com
2. Enter standard_user credentials
3. Click Login button
4. Wait for page to load
5. Verify URL has changed
6. Verify inventory page loaded""",
        "expected": """✓ URL changes from / to /inventory.html
✓ Inventory page loads successfully
✓ Products are displayed
✓ Navigation menu appears
✓ No error messages shown
✓ Page load is reasonably quick (< 5 seconds)""",
        "test_data": """Username: standard_user
Password: secret_sauce"""
    },
    {
        "num": 18,
        "title": "TC018 - Verify Form Field Validation Icons",
        "steps": """1. Navigate to https://saucedemo.com
2. Enter invalid credentials
3. Click Login button
4. Observe validation icons
5. Verify red X icons appear on error fields
6. Clear fields and verify icons disappear on next attempt""",
        "expected": """✓ Red X icon appears next to username on error
✓ Red X icon appears next to password on error
✓ Icons are clearly visible
✓ Icons disappear when error is cleared
✓ Icons help user identify which fields need attention""",
        "test_data": """Username: invalid_user
Password: wrong_password"""
    },
    {
        "num": 19,
        "title": "TC019 - Verify Case Sensitivity of Credentials",
        "steps": """1. Navigate to https://saucedemo.com
2. Enter uppercase version of username (STANDARD_USER)
3. Enter password
4. Click Login button
5. Verify if credentials are case-sensitive or insensitive""",
        "expected": """✓ If case-insensitive: Login succeeds
✓ If case-sensitive: Login fails with error message
✓ Behavior is consistent and documented
✓ Error message (if applicable) is clear""",
        "test_data": """Username: STANDARD_USER (or mixed case)
Password: secret_sauce"""
    },
    {
        "num": 20,
        "title": "TC020 - Verify Login Page Accessibility",
        "steps": """1. Navigate to https://saucedemo.com
2. Verify form can be submitted with keyboard (Tab + Enter)
3. Verify all form fields are accessible
4. Check for ARIA labels
5. Verify focus order is logical""",
        "expected": """✓ Form elements are keyboard accessible
✓ Tab order is logical (username → password → login)
✓ Enter key submits form from any input field
✓ Focus indicators are visible
✓ Screen reader support (ARIA labels present)""",
        "test_data": """N/A - Accessibility test"""
    }
]

# Add test scenarios to worksheet
current_row = 5
for scenario in test_scenarios:
    num_cell = ws.cell(row=current_row, column=1)
    num_cell.value = scenario["num"]
    num_cell.alignment = Alignment(horizontal="center", vertical="top")
    num_cell.border = border
    num_cell.font = Font(size=10)
    
    title_cell = ws.cell(row=current_row, column=2)
    title_cell.value = scenario["title"]
    title_cell.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
    title_cell.border = border
    title_cell.font = Font(bold=True, size=10)
    
    steps_cell = ws.cell(row=current_row, column=3)
    steps_cell.value = scenario["steps"]
    steps_cell.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
    steps_cell.border = border
    steps_cell.font = Font(size=9)
    
    expected_cell = ws.cell(row=current_row, column=4)
    expected_cell.value = scenario["expected"]
    expected_cell.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
    expected_cell.border = border
    expected_cell.font = Font(size=9)
    
    data_cell = ws.cell(row=current_row, column=5)
    data_cell.value = scenario["test_data"]
    data_cell.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
    data_cell.border = border
    data_cell.font = Font(size=9)
    
    # Set row height based on content
    ws.row_dimensions[current_row].height = max(40, len(scenario["steps"].split('\n')) * 15)
    
    current_row += 1

# Add summary section
summary_row = current_row + 2
ws.merge_cells(f'A{summary_row}:E{summary_row}')
summary_cell = ws[f'A{summary_row}']
summary_cell.value = "Test Summary"
summary_cell.font = Font(bold=True, size=12, color="FFFFFF")
summary_cell.fill = PatternFill(start_color="366092", end_color="366092", fill_type="solid")
summary_cell.alignment = Alignment(horizontal="left", vertical="center")

summary_row += 1
summary_data = [
    ["Total Test Cases:", len(test_scenarios)],
    ["Happy Path Tests:", 5],
    ["Negative Scenario Tests:", 7],
    ["Edge Case Tests:", 3],
    ["UI Validation Tests:", 5],
    ["Application URL:", "https://saucedemo.com"],
    ["Test User Account:", "standard_user"],
    ["Test Password:", "secret_sauce"],
]

for item in summary_data:
    ws.merge_cells(f'A{summary_row}:B{summary_row}')
    label_cell = ws[f'A{summary_row}']
    label_cell.value = item[0]
    label_cell.font = Font(bold=True, size=10)
    label_cell.alignment = Alignment(horizontal="left", vertical="center")
    
    ws.merge_cells(f'C{summary_row}:E{summary_row}')
    value_cell = ws[f'C{summary_row}']
    value_cell.value = item[1]
    value_cell.font = Font(size=10)
    value_cell.alignment = Alignment(horizontal="left", vertical="center")
    
    summary_row += 1

# Save the workbook
output_path = r"C:\Users\Coder_Radhika\Test_Scenarios.xlsx"
wb.save(output_path)

print(f"✓ Excel file created successfully: {output_path}")
print(f"✓ Worksheet name: 86d2yyf8w (Task ID)")
print(f"✓ Total test scenarios: {len(test_scenarios)}")
print(f"✓ All test data and step-by-step instructions included")
