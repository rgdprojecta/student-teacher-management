# Campus Portal and MongoDB CRUD verification

Updated November 19, 2026, after adding browser-based student management.

## Current implementation

The user authorized implementing the previously discussed advance MongoDB
CRUD example in the existing project. The database Router now provides
Create, Read, Update, and Delete using the existing Student model.
The web page now uses those same endpoints for its form, student table,
Edit, Cancel, and Delete controls.

| Method | URL | Result |
| --- | --- | --- |
| GET | /api/addStudent | Student management page, 200 |
| POST | /api/addStudent | Save a student, 201 JSON |
| GET | /api/addStudent/all | Read all MongoDB students, 200 JSON array |
| GET | /api/addStudent/search?q=name-or-email | Search with findOne, 200 JSON object or 404 |
| GET | /api/addStudent/:id | Read one student, 200 JSON |
| PUT | /api/addStudent/:id | Update all four fields, 200 JSON |
| DELETE | /api/addStudent/:id | Delete a student, 204 with no body |

Use the MongoDB document's _id for :id. The /all and /search routes are registered before
/:id so that their names are not treated as ObjectIds.

- Create uses new Student() and save().
- Read uses Student.find() and Student.findById(); search uses Student.findOne().
- Update uses findById(), assigns the four fields, then calls save().
  This reuses the Create validation and Promise pattern.
- Delete uses Student.findByIdAndDelete().
- Handlers use the existing .then() / .catch() response style.
- Missing documents return 404. Malformed IDs and handled validation/save
  errors return 400. The read-all handler returns 500 if its query fails.
- PUT requires name, email, course, and yearLevel.
- The browser loads the student list automatically. Add submits the form
  without leaving the page; Edit loads a record into the same form and
  Save changes sends PUT. Cancel restores Add mode without saving.
- Delete asks for confirmation and removes the selected record. Empty 204
  responses are handled without attempting to parse JSON.
- Postman endpoints and their JSON responses remain available.

## Existing connections and preserved features

- app.js still mounts studentDatabaseRoutes at /api/addStudent.
- The database remains mongodb://127.0.0.1:27017/student_management.
- The collection remains lowercase students.
- The HTML form keeps its POST action; its inline JavaScript sends browser
  CRUD requests with fetch to the existing API.
- The Student model logic, application startup, middleware, package files,
  and role-specific portal routes/pages are preserved.
- The earlier /api/students endpoints still use the Module 6 array.
  They do not read the MongoDB documents.
- Maintenance remains false.

The earlier backend update changed routes/studentDatabaseRoutes.js.
The current UI update changes public/addStudent.html, public/styles.css,
public/home.html, and this report. The home link is now Manage students.
The UI uses plain inline JavaScript and the existing sidebar, typography,
green-gray colors, and table styles. The desktop form has two columns;
it becomes one column on small screens. The table scrolls locally on mobile.
No packages or schema fields were added. The backend files were unchanged
by this UI update.

## Lesson source and advance implementation

The complete November 12 recording is ELECTIVE3 - BSIT 4A Online Synchronous
Class 11122026-20261112_055838UTC-Meeting Recording.mp4, duration 2:42:16.

- Around 1:43, Module 7 slide 41 shows the Student schema/model.
- Around 2:10, the demonstrated database connection is
  mongodb://127.0.0.1:27017/student_management, with async/await startup.
- The discussion after 2:03:15 assigns form inputs instead of fixed values.
- Around 2:35-2:38, sir assigns Express Router and defers MongoDB Read,
  Update, and Delete to the next meeting.

The Create/form/Router foundation follows that discussion. The new database
Read, Update, and Delete are an advance continuation requested by the user.
They follow the existing code style; their exact future instructor
implementation has not been supplied and is not claimed to be copied
verbatim from the November 12 recording.
The interactive browser list and Edit/Delete controls are a further UI
extension requested by the user; their JavaScript is not claimed to be a
verbatim copy of that recording.

The Student model remains unchanged:

| Field | Rules |
| --- | --- |
| name | String, required |
| email | String, required, unique index |
| course | String, required |
| yearLevel | Number, required, minimum 1, maximum 4 |

The November 18 reviewer DOCX/PDF is a study snapshot from before this
advance implementation and describes MongoDB Create only. Use the current
code and the endpoint table above for the new CRUD behavior.

## Backend verification

- Independent review: PASS.
- Syntax: all nine JavaScript files passed.
- Final CRUD suite: 41 HTTP requests and 61 checks against real MongoDB.
- Existing array/portal regression: 33 HTTP requests and 51 checks.
- Persistence/restart: 3 HTTP requests and 9 checks.
- Total: 77 HTTP requests, 121 checks, zero failures.

The successful live tests ran the actual app.js on port 3000 and an
actual local MongoDB instance on port 27017 with a separate temporary
data directory. Database operations were not mocked. Existing user
MongoDB documents were not used or modified by these test cases.

Covered:

- GET form without insertion; URL-encoded and JSON Create.
- Actual MongoDB _id, stored input values, and numeric casting.
- Read all, Read one, Update response values and database persistence,
  Delete from the database, empty 204 body, and subsequent 404.
- Four required fields, missing bodies, year values 0/5/nonnumeric/null/empty,
  duplicate emails on Create and Update, malformed IDs, and missing IDs.
- Rejected updates leave stored values unchanged.
- Saved data survives stopping and restarting the Node application.
- Existing array CRUD, 12 portal pages, role denial, guarded direct HTML,
  root redirect, home page, and unknown endpoints.

Only identified test records were deleted. The temporary test database
directory was removed after stopping both test processes. The original
user database directory was not replaced. The application and temporary
MongoDB test server were stopped after verification.

## Browser UI verification

- Independent HTML/JavaScript and CSS review: PASS.
- Inline JavaScript syntax: PASS; all referenced DOM elements exist.
- 51 checks passed in an actual headless Chrome browser, with 21 browser
  fetch responses observed against the real Express app and real MongoDB.
- The test harness loaded the same app source with isolated listener port
  3001 and MongoDB port 27018. Existing user processes on 3000 and 27017
  were left running, and existing student records were not used or changed.
- Browser tests covered empty state, Add, Edit, Save changes, Cancel,
  deleting a record currently being edited, confirmation cancellation,
  duplicate email feedback, browser email/year validation, pending controls,
  form reset, actual database updates/deletes, and reload persistence.
- Student-supplied text is rendered with textContent; an HTML-looking test
  name was displayed literally without creating an image or running script.
- Desktop 1280x900 and mobile 390x844 layouts passed. No full-page horizontal
  overflow occurred. The mobile table scrolls within its wrapper.
- Desktop, mobile, and home-page screenshots were visually reviewed.
- Home -> Manage students navigation passed. No browser JavaScript errors
  occurred in the final test run.
- Only owned test records were removed; temporary browser/database processes
  and their verified workspace directory were cleaned up.
- A read-only request to the existing app on port 3000 confirmed that it
  serves the updated student management page.

## Manual startup and test

1. Start MongoDB Server from the Windows Start menu.
2. In the rgd-express terminal, run:

```text
node app.js
```

3. Open http://localhost:3000/api/addStudent, or use Manage students on Home.
   The page loads saved MongoDB students into its table.
4. Enter Name, a new Email, Course, and Year level 1-4; click Add student.
   The table updates without navigating away. Edit a row, change its fields,
   and click Save changes. Cancel discards unsaved form changes. Delete
   asks for confirmation before removing a row.
5. In Compass, connect to mongodb://127.0.0.1:27017, refresh, and open
   student_management -> students.
6. For JSON/API testing, open http://localhost:3000/api/addStudent/all.
7. Copy the desired document's _id for the remaining Postman requests.

In Postman, use Body > raw > JSON for POST and PUT:

```json
{
  "name": "Rosalie",
  "email": "rosalie.crud01@example.com",
  "course": "BSIT",
  "yearLevel": 4
}
```

- POST http://localhost:3000/api/addStudent -> 201.
- GET http://localhost:3000/api/addStudent/all -> 200.
- GET http://localhost:3000/api/addStudent/ID -> 200.
- PUT http://localhost:3000/api/addStudent/ID -> 200; send all four fields.
- DELETE http://localhost:3000/api/addStudent/ID -> 204 with no body.
- GET the deleted ID -> 404.

Replace ID with the actual MongoDB _id, not the array API's numeric id.
Use a new email for each intended successful Create.

MongoDB Server must be running. Compass and mongosh are optional clients.
The local MongoDB installation runs manually; after a computer restart,
start MongoDB Server before Node. The /api/students array still resets
to its sample records when Node restarts.


## Student search extension ? November 19, 2026

Added a search form above the student table. Search by partial name or email,
case-insensitively, using GET /api/addStudent/search?q=.... The backend calls
Student.findOne() with an $or condition for name and email and returns one
matching document. Regex characters are escaped so typed punctuation is
matched literally. Blank, nonscalar, and overlength queries return 400;
a valid search with no matching student returns 404 with a useful message.

The Search button and Enter key submit the search. Show all or clearing the
input restores the full list. An empty submitted input also loads all students.
The table shows a clear no-match state. Add, Edit, and Delete remain usable
while filtering, and successful writes refresh the active search. Search and
CRUD controls are disabled while requests are pending.

Changes: routes/studentDatabaseRoutes.js, public/addStudent.html,
public/styles.css, and this verification document. No packages or schema
fields were added.

Verification for this extension:

- 36 checks passed with real Express, an isolated real MongoDB database,
  and a headless Chrome browser.
- Confirmed actual Student.findOne calls, partial and case-insensitive names,
  email searches, whitespace handling, one result when multiple records match,
  literal regex characters, missing matches, invalid query shapes and lengths,
  and the existing read-all and read-by-ID routes.
- Browser checks covered Search, keyboard Enter, Show all, clearing the input,
  no-match messages, pending controls, and Add/Edit/Delete with an active search.
  Successful writes were also checked against the isolated MongoDB database.
- Desktop and 390-pixel mobile layouts were checked for page overflow and the
  mobile search form was confirmed to use one column. Screenshots were reviewed.
- Only isolated test data was used. Test browser and database processes were
  stopped after verification.

To try it: restart Node, open /api/addStudent, enter part of a name or email,
and click Search or press Enter. Click Show all to return to all students.


## Interface refresh - November 19, 2026

Refreshed the existing green Campus Portal theme with a dark green sidebar,
a soft page background, white content panels, clearer typography, rounded
inputs and buttons, and consistent tables, focus states, and success/error
messages. The shared stylesheet applies the same treatment across portal
and role pages. Mobile navigation wraps, forms use one column, and wide
tables scroll inside their wrapper rather than widening the page.

The student page now groups Student details and Student records into labeled
sections with field examples. The home page has role cards with concise
purpose descriptions, a Students navigation link, and a student-records
shortcut. The maintenance page uses a matching self-contained visual style.

Changed files: public/styles.css, public/addStudent.html, public/home.html,
public/maintenance.html, and this document. Student-page JavaScript was
verified unchanged. No backend, database schema, or package changes were made.

Validation for this design update:

- 107 checks passed using headless Chrome and an isolated real MongoDB database.
- Rechecked the student search, Enter key, Show all, no-match state, and
  Add/Edit/Delete while filtering against the real API and database.
- All 18 HTML pages were checked for full-page horizontal overflow at
  desktop 1280px and mobile 390px widths. Wide tables remain locally scrollable.
- Verified readable body text and that Cancel stays hidden outside edit mode.
- Reviewed desktop and mobile screenshots of student management, the home
  page, and the student grades page.
- Temporary browser, preview server, and test database processes were stopped
  after verification; existing student records were not used or modified.

To see the updated design, open /home or /api/addStudent and hard refresh
with Ctrl+F5 so the browser loads the latest shared stylesheet.


## Simplified interface - November 19, 2026

Supersedes the previous Interface refresh design at the user's request.
Restored the original simple portal layout, home page, maintenance page,
and student form/search markup. The only added design is scoped to the
student table: a light green header, thin outer border, very subtle
alternating row color, and a light hover color. No cards, dark sidebar,
large rounded panels, or extra content sections remain from that refresh.

The current student JavaScript was retained verbatim, including search,
findOne API integration, and Add/Edit/Delete behavior. The backend and
schema were not changed. The earlier functional verification remains
applicable; this update changes presentation only.
