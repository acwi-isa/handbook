/* =============================================================================
   ACWI FACILITY HANDBOOK — CONTENT
   -----------------------------------------------------------------------------
   This file holds ALL handbook text and the glossary. It is the ONLY file that
   changes when the source Google Doc is updated. The rendering engine (app.js)
   and styling (styles.css) stay the same.

   To update: replace the section HTML / glossary entries below to match the
   latest Doc, then redeploy. See README.md for the full workflow.
   ============================================================================= */

window.HANDBOOK = {
  meta: {
    title: "Facility Handbook",
    org: "Aspire Center for Workforce Innovation",
    address: "5500 W. Madison St., Chicago, Illinois 60644",
    email: "management@acwichi.org",
    phone: "773-466-2294",
    effective: "June 19, 2025",
    updated: "May 2026"
  },

  /* ---------------------------------------------------------------------------
     SECTIONS
     Each section: { id, title, html }
     Use <h3 id="..."> for subsections so they appear in the sidebar & get anchors.
     Glossary terms are auto-linked by app.js — no manual tagging needed here.
     --------------------------------------------------------------------------- */
  sections: [
    {
      id: "introduction",
      title: "Introduction",
      html: `
        <h3 id="welcome">Welcome</h3>
        <p>This Facility Handbook is the primary reference guide for all tenant organizations and their staff at the Aspire Center for Workforce Innovation (ACWI). It covers building operations, access procedures, services, amenities, and policies. Please take time to review it carefully and share it with your team — it will be a useful day-to-day resource.</p>
        <p>Policies and procedures in this handbook will be updated over time. Tenants will be notified of any changes. Questions about anything in this handbook can be directed to the Building Management Team at <a href="mailto:management@acwichi.org">management@acwichi.org</a>.</p>

        <h3 id="about-the-aspire-center">About the Aspire Center</h3>
        <p>The Aspire Center for Workforce Innovation is located in the Austin community of Chicago. ACWI's mission is to serve the Austin community through workforce development services including job placement, financial literacy, career coaching, and small business support — addressing the legacy of disinvestment in Austin and supporting stability and wealth creation for residents.</p>
        <p>The building, formerly Emmet Elementary School, was redesigned by Lamar Johnson Collaborative into a modern community facility and opened on June 19, 2025. The building includes two fully built-out floors; the third floor is unoccupied and off-limits.</p>

        <h3 id="tenant-organizations">Tenant Organizations</h3>
        <p>The Aspire Center is home to the following anchor tenant organizations, each of which operates its own programs and staff:</p>
        <ul>
          <li>Jane Addams Resource Corporation (JARC)</li>
          <li>Westside Health Authority (WHA)</li>
          <li>Austin Coming Together (ACT)</li>
          <li>BMO Bank (BMO)</li>
        </ul>
        <p>Additionally, the following organizations are also located in the building:</p>
        <ul>
          <li>Freedom Defense Center of Austin (FDCA), Cook County Public Defender</li>
          <li>Legal Aid Chicago (LAC)</li>
          <li>Office of LaShawn K. Ford</li>
        </ul>
      `
    },

    {
      id: "building-management",
      title: "Building Management",
      html: `
        <p>The Building Management Team is responsible for the coordination of resources, daily operations, and the overall condition of the building. The goal is to ensure that tenants and their guests experience a safe, well-maintained, and welcoming facility.</p>
        <p>For any building-related question or issue — including maintenance, heating and cooling, lighting, janitorial, or access — your first point of contact is the Building Management Team:</p>
        <table class="tbl kv">
          <tbody>
            <tr><th>Email</th><td><a href="mailto:management@acwichi.org">management@acwichi.org</a></td></tr>
            <tr><th>Phone</th><td><a href="tel:7734662294">773-466-2294</a></td></tr>
            <tr><th>Office</th><td>Suite 220</td></tr>
          </tbody>
        </table>

        <h3 id="key-personnel">Key Personnel</h3>
        <p>The following ACWI staff are available to support tenant needs:</p>
        <table class="tbl personnel">
          <tbody>
            <tr>
              <th>Isa Vazquez</th>
              <td>Chief Operating Officer. Maintains oversight of ACWI operations and leads the Building Management Team.<br><span class="contact">Ext. 9363 &nbsp;·&nbsp; <a href="mailto:ivazquez@acwichi.org">ivazquez@acwichi.org</a></span></td>
            </tr>
            <tr>
              <th>Natalie Goodin</th>
              <td>Interim Executive Director. Oversees ACWI organizational leadership.<br><span class="contact">Ext. 9365 &nbsp;·&nbsp; <a href="mailto:ngoodin@acwichi.org">ngoodin@acwichi.org</a></span></td>
            </tr>
            <tr>
              <th>Ramya Herman</th>
              <td>Front desk and admin support.<br><span class="contact"><a href="mailto:rherman@acwichi.org">rherman@acwichi.org</a></span></td>
            </tr>
            <tr>
              <th>Front Desk Associates</th>
              <td>Stationed at the Front Desk in the Lobby during Regular Hours of Operation. Manage visitor check-in, daily mail, and general front-of-house operations.</td>
            </tr>
          </tbody>
        </table>
        <p>In addition to ACWI staff, the following building personnel support daily operations:</p>
        <table class="tbl personnel">
          <tbody>
            <tr>
              <th>1st Floor Desk</th>
              <td>Staffed by ACT. Located in the Main First Floor Corridor (Corridor 100). Supports wayfinding and visitor assistance after check-in at the Front Desk.</td>
            </tr>
            <tr>
              <th>2nd Floor Desk</th>
              <td>Staffed by WHA. Located in the Main Second Floor Corridor (Corridor 200). Supports wayfinding and visitor assistance after check-in at the Front Desk.</td>
            </tr>
            <tr>
              <th>Security Staff</th>
              <td>Uniformed security staff move through the building throughout the day and after-hours. Contracted via Lincoln Security (see "Security Staffing").</td>
            </tr>
          </tbody>
        </table>
      `
    },

    {
      id: "building-access",
      title: "Building Access",
      html: `
        <h3 id="regular-hours-of-operation">Regular Hours of Operation</h3>
        <div class="callout highlight">
          <strong>Regular Hours of Operation:</strong> Monday through Friday, 8:00&nbsp;AM – 5:00&nbsp;PM.
        </div>
        <p>During Regular Hours of Operation:</p>
        <ul>
          <li>The Main Entrance is unlocked, providing Lobby access to the public.</li>
          <li>The Front Desk in the Lobby is staffed and ready to receive all visitors.</li>
          <li>Door 100 at the threshold between the Lobby and the first floor Main Corridor is unlocked.</li>
          <li>Door 200 at the threshold between the Mezzanine and the Main Corridor on the second floor is unlocked.</li>
        </ul>
        <p>Outside of Regular Hours of Operation, the Main Entrance and corridor doors are closed and locked. See <a href="#after-hours-access" class="xref">After-Hours Access</a> for procedures governing evening and weekend activity.</p>
        <p>Please note that building hours may change depending on season, weather conditions, and at the discretion of Building Management. These changes will be communicated with tenant staff and updated for the public.</p>

        <h3 id="holiday-closures">Holiday Closures</h3>
        <p>Building Management is committed to creating a balanced schedule of holiday closures that best reflects the needs of tenant organizations. The 2026 list of holiday closures is as follows:</p>
        <ul>
          <li>New Year's Day: Thursday, January 1</li>
          <li>Martin Luther King Jr. Day: Monday, January 19</li>
          <li>Memorial Day: Monday, May 25</li>
          <li>Juneteenth National Independence Day: Friday, June 19</li>
          <li>Independence Day: Friday, July 3 <em>(Observed)</em></li>
          <li>Labor Day: Monday, September 7</li>
          <li>Indigenous Peoples' Day: Monday, October 12</li>
          <li>Veterans Day: Wednesday, November 11</li>
          <li>Thanksgiving Day + day after: Thursday, November 26 – Friday, November 27</li>
          <li>Winter Holidays: Wednesday, December 23 – Friday, December 26</li>
        </ul>
        <div class="callout note">
          <strong>Note:</strong> This list is not a comprehensive list of building closures and is subject to change. Please contact Building Management for the most up-to-date schedule.
        </div>
        <p>During holiday closures, there will be no ACWI staff on site, no security staff on site, and no building amenities will be available for use. The building will be secured all day and only Designated Emergency Access Personnel will be able to enter. No package deliveries will be received during this time.</p>

        <h3 id="tenant-access">Tenant Access</h3>
        <p>All ACWI employees and tenant staff are issued a key fob and a Building ID.</p>
        <ul>
          <li>The key fob provides electronic access to designated areas of the building, including tenant office spaces.</li>
          <li>The Building ID must be displayed at all times when moving about the building. Anyone without a visible Building ID will be asked to check in at the Front Desk.</li>
        </ul>
        <p>If a key fob or Building ID is lost or stolen, report this to the Building Management Team immediately. Please be aware that replacement fees of $15 apply.</p>
        <div class="callout highlight">
          Tenant staff may access the building using their key fobs Monday through Friday, 7:00&nbsp;AM – 7:00&nbsp;PM — one hour before and after Regular Hours of Operation.
        </div>
        <p><strong>Do not share or transfer your key fob or Building ID to another person.</strong> If a key needs to be reassigned, return it to the Building Management Team, who will issue it to the new employee.</p>

        <h3 id="onboarding-and-offboarding-tenant-staff">Onboarding and Offboarding Tenant Staff</h3>
        <p>When a new staff member joins your organization or an existing staff member departs, your ops lead must submit the Staff Change Form to notify the Building Management Team.</p>
        <div class="callout form">
          <span class="form-label">Staff Change Form</span>
          <a href="https://aspire.fillout.com/staff" target="_blank" rel="noopener">aspire.fillout.com/staff</a>
        </div>
        <p><strong>For new staff:</strong></p>
        <ul>
          <li>Submit the Staff Change Form when a new staff member joins.</li>
          <li>The Building Management Team will coordinate directly with the new staff member to issue a key fob and Building ID.</li>
        </ul>
        <p><strong>For departing staff:</strong></p>
        <ul>
          <li>The ops lead is responsible for collecting the departing staff member's key fob and Building ID before their last day.</li>
          <li>Return both items to the Building Management Team in Suite 220.</li>
          <li>Submit the Staff Change Form so the Building Management Team can deactivate the staff member's building access immediately.</li>
        </ul>

        <h3 id="designated-emergency-access-personnel">Designated Emergency Access Personnel</h3>
        <p>Each tenant should maintain a list of senior staff members — such as operations or program team leads — who are authorized to access the building outside of Regular Hours of Operation in case of emergency or special circumstances. These individuals are your Designated Emergency Access Personnel.</p>
        <p>To add a staff member as Designated Emergency Access Personnel, your ops lead should submit the Staff Change Form and select the "other" option.</p>
        <p>Tenants are responsible for maintaining their own list of who holds this access level. To request a current list of your organization's Designated Emergency Access Personnel on file with ACWI, email <a href="mailto:management@acwichi.org">management@acwichi.org</a>.</p>

        <h3 id="visitor-access">Visitor Access</h3>
        <p>All visitors must check in at the Front Desk and receive a Visitor Badge before proceeding into the building.</p>

        <h4>Walk-Ins</h4>
        <p>Members of the public do not need an appointment to access public areas of the building. They may sign in at the Front Desk and, upon receiving a Visitor Badge, proceed to the following public areas:</p>
        <ul>
          <li>Open seating in the Lobby</li>
          <li>Open seating in the Mezzanine</li>
          <li>Open seating on the Roof Terrace</li>
          <li>Small and medium conference rooms on the Mezzanine</li>
          <li>Restrooms</li>
        </ul>

        <h4>Program Participants and Guests with Appointments</h4>
        <p>Visitors arriving for a scheduled appointment with tenant staff should be pre-registered in the Tenant Portal by the tenant ahead of their visit. This helps Reception facilitate a smooth and timely check-in.</p>
        <p><strong>At check-in:</strong></p>
        <ul>
          <li>Reception will confirm the appointment in the Tenant Portal, which sends an automatic notification to the tenant staff member expecting the visitor.</li>
          <li>If no registration is found, Reception will contact the appropriate tenant staff directly to confirm the appointment.</li>
          <li>Once confirmed, the visitor receives a Visitor Badge.</li>
        </ul>
        <p><strong>After check-in, visitors with appointments will be directed or escorted to their destination:</strong></p>
        <ul>
          <li>Reception staff will assist visitors in the Lobby and direct them toward the appropriate floor or corridor.</li>
          <li>The 1st Floor Desk (ACT) and 2nd Floor Desk (WHA) provide additional wayfinding assistance for visitors moving through the corridors.</li>
          <li>Staff at the 1st and 2nd Floor Desks will ask unaccompanied visitors their destination and confirm they have an appointment, but will not provide direct access to tenant spaces.</li>
          <li>Tenant teams should plan to meet their visitors in the Lobby or at the 1st or 2nd Floor Desk once they receive a check-in notification.</li>
        </ul>
        <div class="callout note">
          <strong>Note:</strong> Until a visitor's destination and appointment are confirmed, they will not be granted access to tenant corridors or office spaces.
        </div>

        <h3 id="after-hours-access">After-Hours Access</h3>
        <div class="callout highlight">
          After-Hours Access is any use of the building outside of Regular Hours of Operation, which requires advance notice and follows distinct protocols.
        </div>
        <div class="callout form">
          <span class="form-label">Building Access Request Form</span>
          <a href="https://aspire.fillout.com/accessrequest" target="_blank" rel="noopener">aspire.fillout.com/accessrequest</a>
        </div>
        <p>Tenant staff have individual access to the building and their tenant space via key fob until 7:00 PM on weekdays. However, tenants may request access to the building outside of Regular Hours of Operation for meetings or programs. The following guidelines apply to all after-hours activity.</p>

        <h4>Weekday After-Hours Activity</h4>
        <div class="callout highlight">
          With advance notice, tenants may host meetings or programming on weekdays after-hours. All activity must conclude by 8:00&nbsp;PM, and all tenant staff must exit the building by 9:00&nbsp;PM.
        </div>
        <p>Submit a Building Access Request Form at least two weeks in advance. Include an initial guest list; all guests will be individually registered ahead of the event.</p>
        <ul>
          <li>The hosting tenant is responsible for building access: meeting guests at the front door, recording sign-ins, and escorting guests to and from the meeting location.</li>
          <li>ACWI staff, security, and property management support are not available outside of Regular Hours of Operation.</li>
        </ul>
        <div class="callout note">
          <strong>JARC After-Hours Programming:</strong> ACWI and JARC are working together to finalize procedures for regularly scheduled after-hours JARC programming. In the meantime, please contact <a href="mailto:management@acwichi.org">management@acwichi.org</a> for current guidance.
        </div>

        <h4>Weekend Access</h4>
        <p>Weekend access is available for two types of activity:</p>
        <p><strong>Internal stakeholder meetings</strong> (board members, non-tenant staff, partners):</p>
        <ul>
          <li>No security is required.</li>
          <li>Submit a Building Access Request at least two weeks in advance.</li>
        </ul>
        <p><strong>Programming that uses the Lobby or includes a public guest list:</strong></p>
        <ul>
          <li>Security is required and must be arranged at the tenant's expense. Tenants may not provide their own security — ACWI will coordinate.</li>
          <li>Submit a Building Access Request at least two weeks in advance.</li>
        </ul>
        <p><strong>For all weekend activity:</strong></p>
        <ul>
          <li>Include an initial attendee list with your request; all attendees will be individually registered ahead of the activity.</li>
          <li>The hosting tenant is responsible for building access: meeting attendees at the front door, recording sign-ins, escorting guests to and from the location, and ensuring the building is secure upon departure.</li>
          <li>ACWI staff and property management support are not available outside of Regular Hours of Operation.</li>
        </ul>

        <h3 id="third-floor">Third Floor</h3>
        <div class="callout note">
          <strong>Note:</strong> The third floor is an active construction site and is not accessible to the public or to tenant staff. Access is limited to approved construction personnel only. Please do not attempt to access the third floor, and contact the Building Management Team with any questions.
        </div>
      `
    },

    {
      id: "space-use-guidelines",
      title: "Space Use Guidelines",
      html: `
        <p>The Aspire Center is a professional, community-oriented facility. We ask all tenants, staff, and visitors to help maintain an environment that is welcoming, safe, and conducive to the services being provided here. The following guidelines apply to all persons using ACWI spaces.</p>
        <p><strong>Please do not:</strong></p>
        <ul>
          <li>Engage in any activity prohibited by law.</li>
          <li>Engage in disruptive or unsafe behavior, including interfering with building operations or the use of the space by others.</li>
          <li>Harass, intimidate, follow, or make unwanted contact with building visitors or staff.</li>
          <li>Use loud, abusive, or profane language.</li>
          <li>Leave a vulnerable adult or child under the age of 18 unattended.</li>
          <li>Take photographs or videos of people without their permission.</li>
          <li>Sleep in any public spaces.</li>
          <li>Enter the building with hygiene conditions or unsanitary belongings that interfere with use of the building by others.</li>
          <li>Enter the building without shoes or clothing covering both upper and lower torso, or remove clothing while inside.</li>
          <li>Solicit, distribute leaflets, or post notices without permission from ACWI management.</li>
          <li>Bring animals other than service or support animals.</li>
          <li>Park vehicles on ACWI premises for purposes other than ACWI use.</li>
          <li>Use bicycles, skates, skateboards, or similar items on ACWI property.</li>
          <li>Bathe, shave, or wash clothes on the premises.</li>
          <li>Engage in any activity prohibited by ACWI's computer and internet use guidelines.</li>
          <li>Block common walkways or leave items unattended.</li>
          <li>Bring weapons of any kind into the building.</li>
        </ul>
        <p>Violations of these guidelines may result in removal from the facility and/or suspension of program privileges. Illegal activity may result in arrest.</p>
        <p>To appeal a suspension, submit a written request to the ACWI Executive Leadership Team at 5500 W. Madison St., Chicago, Illinois 60644 within ten (10) business days of receiving notice of the violation. Appeals will be reviewed within ten (10) business days of receipt. The suspension remains in effect during the review period. The decision will be sent by email or U.S. mail and is final.</p>
      `
    },

    {
      id: "security-and-safety",
      title: "Security and Safety",
      html: `
        <p>ACWI's security and safety program is designed to ensure that tenants, staff, and visitors feel safe in the building and that services can be delivered without disruption. The program includes on-site security staffing, electronic and manual access controls, a fully automated fire and smoke detection system, and full-coverage security cameras on the interior and exterior of the building.</p>
        <p>Questions or concerns about security personnel or procedures should be directed to the Building Management Team at <a href="mailto:management@acwichi.org">management@acwichi.org</a>.</p>

        <h3 id="tenant-emergency-contacts">Tenant Emergency Contacts</h3>
        <p>Each tenant should designate a single staff member as their emergency contact — the person the Building Management Team will notify in case of a building emergency after hours, such as a fire, theft, or other incident. Please provide this person's name and phone number to <a href="mailto:management@acwichi.org">management@acwichi.org</a>.</p>

        <h3 id="staff-precautions">Staff Precautions</h3>
        <p>Building security is a shared responsibility. During the day, ensure that entrances to your suite are not left unattended. Lock up valuables — including laptops, phones, and personal items — any time a workstation is unattended. When leaving for the day, ensure that all suite entrances are locked, lights are turned off, and the space is secure.</p>

        <h3 id="building-keys-and-key-fobs">Building Keys and Key Fobs</h3>
        <p>You are responsible for any keys or key fobs issued to you through the Building Management Team. Do not transfer a key or fob to another employee — if a key needs to be reassigned, return it to the Building Management Team. Keys may only be duplicated by the Building Management Team.</p>
        <p><strong>If your key fob is lost or stolen, notify the Building Management Team immediately.</strong> Please be aware that replacement fees apply.</p>
        <p>All locks in the building are part of a Building Master Key System, which allows the Building Management Team access to all areas in case of emergency. No locks may be changed, and no additional locks or bolts may be added to any door within your suite without prior coordination with the Building Management Team.</p>

        <h3 id="security-staffing">Security Staffing</h3>
        <div class="callout highlight">
          Security is provided by an external contractor (Lincoln Security). One to two unarmed security officers are on site Monday through Friday, 6:00&nbsp;AM – 2:00&nbsp;AM. The number of officers on site varies by time of day.
        </div>
        <ul>
          <li>Security officers have access to building cameras and monitor the facility throughout their shift.</li>
          <li>Security officers are not permitted to grant access to the building. Building access is managed through the key fob system and the Building Management Team.</li>
          <li>During Regular Hours of Operation, security officers are typically stationed in the Lobby in proximity to the Front Desk.</li>
        </ul>

        <h3 id="incident-reports">Incident Reports</h3>
        <p>The Building Management Team is required to document all accidents, thefts, and other notable incidents on the property. Please cooperate with any questions from security or building staff related to an incident.</p>

        <h3 id="firearms">Firearms</h3>
        <p>ACWI prohibits the carrying or concealment of firearms in the building. This is grounds for immediate removal.</p>

        <h3 id="solicitation-and-suspicious-persons">Solicitation and Suspicious Persons</h3>
        <p>Solicitation is not permitted in the building. If someone is soliciting in your suite or the common areas, contact the Building Management Team, who will send appropriate personnel to escort them off the premises.</p>
        <p>If you observe suspicious or concerning behavior in the building, contact the Front Desk immediately. If possible, note the person's appearance and clothing to assist security in locating them.</p>

        <h3 id="smoking-and-vaping">Smoking and Vaping</h3>
        <p>The Aspire Center is a completely smoke-free and vape-free building. Smoking and vaping are prohibited in all areas, including the Roof Terrace, lobbies, corridors, restrooms, offices, and all other interior spaces. Per Chicago ordinance, smoking is not permitted within 15 feet of the building entrance.</p>

        <h3 id="pets">Pets</h3>
        <p>Pets are not permitted in the building. Trained service animals and support animals are welcome.</p>
      `
    },

    {
      id: "building-services",
      title: "Building Services",
      html: `
        <h3 id="service-requests">Service Requests</h3>
        <p>All requests for building services should be submitted through the Tenant Portal. Office managers or designated tenant contacts should familiarize themselves with this process.</p>
        <p>Tenants should not make direct requests to WHA property management staff or any other vendor. All requests go through the Building Management Team, who will coordinate accordingly.</p>
        <p>Common service request types include:</p>
        <ul>
          <li>Cleaning in common areas</li>
          <li>HVAC and temperature issues</li>
          <li>Electrical work (wiring, light replacement, etc.)</li>
          <li>Furniture repairs in common areas</li>
          <li>Keys and locks</li>
          <li>Plumbing</li>
          <li>Large trash or recycling needs</li>
        </ul>

        <h3 id="cleaning">Cleaning</h3>
        <h4>Day Cleaning</h4>
        <p>Cleaning staff are on duty during Regular Hours of Operation, Monday through Friday. They clean restrooms, kitchen pantries, and public areas, respond to emergency cleaning needs such as spills, and spot-clean high-touch surfaces and elevators throughout the day.</p>
        <h4>Tenant Office Space Cleaning</h4>
        <p>Tenant office spaces are not included in the regular building maintenance schedule. Each tenant is responsible for arranging cleaning of their own space.</p>
        <h4>Trash and Recycling</h4>
        <p>Trash and recycling are collected every evening. For special disposal needs, submit a service request through the Tenant Portal or contact the Building Management Team.</p>

        <h3 id="elevators">Elevators</h3>
        <p>There are two passenger elevators in the Lobby/Mezzanine, programmed to access the first and second floors. The third floor is an active construction site and is not accessible via the elevators to the public or tenant staff.</p>
        <p>The west elevator has rear access to the service corridors on the first and second floors, enabling easy access to the loading dock and catering kitchen. Any prolonged or potentially disruptive elevator use should be communicated to the Building Management Team in advance.</p>
        <p>If you notice an issue with an elevator — such as an indicator light out or a ringer not working — submit a service request through the Tenant Portal, noting the car and the issue.</p>

        <h3 id="mail-and-small-packages">Mail and Small Packages</h3>
        <p>USPS mail and hand-carried packages are received and sorted by Reception and held at the Front Desk. Reception will notify tenant staff by email when mail or packages are ready for pickup. Please retrieve promptly to help maintain a clean and professional Front Desk area.</p>
        <ul>
          <li>Front Desk Associates will not sign for tenant deliveries. Tenant staff or their ops team must be available to sign for any delivery requiring a signature.</li>
          <li>Mail and packages will not be held at the Front Desk overnight.</li>
          <li>Deliveries requiring carts or hand trucks must be directed to the loading dock. Reception will notify the relevant tenant ops team when a loading dock delivery arrives.</li>
        </ul>
        <p>Loading dock hours are 8:00&nbsp;AM – 5:00&nbsp;PM, Monday through Friday.</p>

        <h3 id="hvac">HVAC</h3>
        <p>Heating and cooling are provided Monday through Friday, 7:00&nbsp;AM – 7:00&nbsp;PM. Requests for HVAC service outside of these hours must be submitted in advance through the Tenant Portal. All adjustments must be made by building staff.</p>
        <p>Personal heaters and fans are not permitted in the building. If you are experiencing temperature issues, submit a service request through the Tenant Portal or contact the Building Management Team.</p>

        <h3 id="plumbing">Plumbing</h3>
        <p>Plumbing fixtures and appliances should be used only for their intended purposes. No foreign substances should be placed in drains or fixtures. Damage resulting from misuse by a tenant, its staff, or guests is the responsibility of that tenant.</p>

        <h3 id="tenant-construction-and-alterations">Tenant Construction and Alterations</h3>
        <p>All contractors and installation technicians must be referred to the Building Management Team before any work begins. A Construction Disruption Notice must be submitted and approved by the ACWI Executive Director before any work may commence — including installation of phones, electrical devices, doors, or any modification to floors, walls, ceilings, or other building surfaces.</p>
        <p>Tenant construction must be scheduled at times agreed to in advance and carried out in a way that does not interfere with other tenants.</p>

        <h3 id="recycling">Recycling</h3>
        <p>Recycling containers are available throughout the building and are collected nightly. Please separate recycling from general waste.</p>
        <p><strong>Recyclable materials include:</strong></p>
        <ul>
          <li>Cardboard (including clean, empty pizza boxes)</li>
          <li>Drink boxes and milk cartons</li>
          <li>Envelopes of any type (remove plastic windows)</li>
          <li>Files, folders, junk mail, and office paper</li>
          <li>Magazines, catalogs, and newspapers</li>
          <li>Metal cans (empty, clean, and dry)</li>
          <li>Paper boxes (cereal, pasta, tissue, shoe, gift, etc.)</li>
          <li>Plastics labeled #1 or #2 (empty, clean, and dry)</li>
          <li>Telephone directories and books</li>
          <li>Household cleaning supply bottles (empty, clean, and dry)</li>
        </ul>
        <p><strong>Non-recyclable materials include:</strong></p>
        <ul>
          <li>Aerosol cans</li>
          <li>Batteries and electronics</li>
          <li>Fluorescent bulbs or tubes</li>
          <li>Hazardous materials (paint, pesticides, contaminated materials)</li>
          <li>Medical waste</li>
          <li>Bricks, concrete, and other building materials</li>
        </ul>

        <h3 id="sustainability">Sustainability</h3>
        <p>Aspire realizes a more environmentally sustainable future for the community, with learning opportunities through the building itself. The renovation goals and strategies of the redevelopment of the former Emmet Elementary School align closely with Living Building Challenge guidelines, which utilize passive design strategies including operable windows, triple glazing, continuous insulation, and daylight strategies.</p>
        <p>ACWI is committed to protecting and preserving our environment, and asks that you support this effort by taking the following actions:</p>
        <ul>
          <li>Optimize the energy settings on computers and other electronic devices and make sure to shut them down at the end of the day.</li>
          <li>Unplug printers, scanners, and copiers that are only used occasionally.</li>
          <li>Turn off all lights and any audio/visual equipment that are not being used.</li>
          <li>Keep things digital and minimize the use of materials whenever possible; do not use unnecessary amounts of paper.</li>
          <li>Bring in mugs/glasses/utensils to reduce the use of paper/plastic goods.</li>
        </ul>
      `
    },

    {
      id: "building-amenities",
      title: "Building Amenities",
      html: `
        <h3 id="community-meeting-rooms">Community Meeting Rooms</h3>
        <p>The building includes four reservable spaces available to tenants and the broader community:</p>
        <div class="table-scroll">
          <table class="tbl grid">
            <thead>
              <tr><th>Room</th><th>Location</th><th>Capacity</th><th>Notes</th></tr>
            </thead>
            <tbody>
              <tr><td>Flex Room (Room 107)</td><td>First floor, Lobby</td><td>24 seated / 48 standing</td><td>Reservation required at all times. Additional amenities available.</td></tr>
              <tr><td>Medium Conference (Room 205.3)</td><td>Second floor, Mezzanine</td><td>10 people</td><td>Walk-in or reservation.</td></tr>
              <tr><td>Small Conference (Room 205.2)</td><td>Second floor, Mezzanine</td><td>5 people</td><td>Walk-in or reservation.</td></tr>
              <tr><td>Small Conference (Room 205.1)</td><td>Second floor, Mezzanine</td><td>5 people</td><td>Walk-in or reservation.</td></tr>
            </tbody>
          </table>
        </div>
        <p>All four rooms are equipped with display monitors and cameras for hybrid facilitation. Public WiFi (Lift Zone) is available in all reservable spaces.</p>
        <p>The Flex Room can be reserved with additional amenities including microphones, whiteboards, AV support, and hospitality and catering services. Contact the Building Management Team for details.</p>
        <div class="callout note">
          <strong>Furniture policy:</strong> Furniture may not be removed from any meeting room. Tenants may request furniture rearrangement in the Flex Room or Medium Conference Room in advance. Small conference rooms have fixed configurations.
        </div>

        <h4>Walk-In Availability</h4>
        <p>When not reserved, the small and medium conference rooms are available on a first-come, first-served basis. Check in at the Front Desk for a walk-in reservation. Room availability is displayed on the monitors outside each room.</p>
        <p>The Flex Room requires a reservation at all times and is never available on a walk-in basis.</p>
        <p>All rooms are available during Regular Hours of Operation. Use of any room outside of Regular Hours of Operation requires a separate <a href="#after-hours-access" class="xref">After-Hours Access</a> request.</p>

        <h4>How to Reserve a Room</h4>
        <p>Tenants can reserve rooms through the Tenant Portal. Sign in and follow these steps:</p>
        <div class="callout form">
          <span class="form-label">Tenant Portal — Room Reservations</span>
          <a href="https://www.ng1.angus.mrisoftware.com/Tenant/1200000386/main/Default.aspx#/list" target="_blank" rel="noopener">Open the Tenant Portal</a>
        </div>
        <ol>
          <li>Select "New Reservation."</li>
          <li>Select the space you would like to reserve.</li>
          <li>Using the calendar tool, select the appropriate block(s) of time.</li>
          <li>Complete the question form with as many details as possible.</li>
          <li>Press "Create" at the end of the form.</li>
        </ol>
        <p>After submitting, you will receive an automated email confirming receipt of your request with a status of pending approval. Your reservation is not confirmed until you receive a separate approval notification.</p>

        <h4>Reservation Guidelines</h4>
        <ul>
          <li>Reservations can be requested up to 90 days in advance.</li>
          <li>Reservations are generally limited to one per person per day to ensure equitable access, but requests will be evaluated on a case-by-case basis.</li>
          <li>To allow adequate time for coordination, submit requests between 90 and 7 days in advance. Requests are reviewed weekly. Submit by 12:00 PM on Friday for the following week — requests submitted after that deadline may not be approved. If you miss the deadline, contact the Building Management Team directly.</li>
          <li>Repeated last-minute cancellations or no-shows may result in restricted reservation access.</li>
          <li>Larger gatherings or events with catering may incur fees to cover operational costs to ACWI.</li>
          <li>These spaces are intended for community development, workforce development, and mission-aligned activities. Requests for personal events such as birthday parties or baby showers will not be approved.</li>
        </ul>
        <p>External use of meeting rooms for the community is in early stages at this time. For the most updated information, have your ops lead contact the Building Management Team directly.</p>
        <p>Other questions about room reservations? Email <a href="mailto:management@acwichi.org">management@acwichi.org</a>.</p>

        <h3 id="tenant-lounge">Tenant Lounge</h3>
        <p>The Tenant Lounge is located at the north side of the Main Corridor on the second floor and is exclusively for ACWI employees and tenant staff. There is only one Tenant Lounge in the building. It is accessible by key fob only and includes a refrigerator, ice machine, microwave, counter space, seating, and a TV for tenant use.</p>
        <p>The Tenant Lounge wall has a bulletin board featuring helpful resources and information about happenings around the building. Check it regularly for updates. Please do not alter material posted by ACWI on the bulletin board. Tenants are encouraged to use the designated space on the bulletin board to post announcements and messages.</p>
        <p>Please be considerate of this shared space! Food and other materials should be cleaned and stored promptly. The refrigerator is cleaned and emptied on Friday evenings; please plan accordingly.</p>
        <p>Additional guidelines for Tenant Lounge usage are posted on the bulletin board.</p>

        <h3 id="roof-terrace">Roof Terrace</h3>
        <p>The Roof Terrace is a public outdoor space on the second floor, accessible from the Mezzanine. It features multiple sitting areas, a pollinator garden, and a fire pit and A/V capabilities.</p>
        <p>The terrace may close seasonally or during unsafe weather conditions, such as when surfaces are slippery.</p>
        <p>To help keep the space safe and welcoming for everyone, please observe the following guidelines: no smoking or vaping; do not stand on the rocks near the railing or lean on the railing; do not stand on chairs, tables, or the terrace lighting; and do not sit on the fire pit. Food and drink are welcome on the terrace — please make sure all trash is placed in the proper receptacles.</p>
        <p>To inquire about reserving the Roof Terrace for a special program, contact the Building Management Team at <a href="mailto:management@acwichi.org">management@acwichi.org</a>.</p>

        <h3 id="public-wifi">Public WiFi</h3>
        <p>Free public WiFi is available in the Lobby and all public spaces. This network is separate from tenant networks. To connect, follow the COMCAST Lift Zone guidelines.</p>

        <h3 id="common-areas-and-bulletin-boards">Common Areas and Bulletin Boards</h3>
        <p>Please keep corridors, elevators, and other common areas clear. Tenant property — including storage, freight, and displays — should not be kept outside of your suite.</p>
        <p>Each tenant has a bulletin board immediately outside their office door. Use these boards to share organizational information and promote programs and events. Do not post on walls or in corridors. Content should be appropriate, clearly written, dated, and include contact information. Notices are subject to removal after 30 days or at the discretion of building management.</p>

        <h3 id="advertising-and-signage">Advertising and Signage</h3>
        <p>Do not alter the exterior appearance of the building by installing signs, advertisements, or notices on exterior walls, windows, shared corridors, or surfaces visible from outside without prior approval. Requests to post materials in public areas must be submitted to the Building Management Team, which has sole discretion over placement.</p>
        <p>No nails, hooks, or screws may be driven into any part of the building except by the Building Management Team. Customary artwork or wall hangings within your suite are permitted.</p>
        <p>Any filming outside of tenant spaces must be approved in advance by building management.</p>
      `
    },

    {
      id: "transportation",
      title: "Transportation",
      html: `
        <h3 id="bicycle-parking">Bicycle Parking</h3>
        <p>Limited bicycle parking is available at racks located outside the Main Entrance and at the North Parking Lot. Bicycles, skateboards, and scooters are not permitted inside the building. Bicycle locks are available at the Front Desk to borrow during Regular Hours of Operation.</p>

        <h3 id="vehicle-parking">Vehicle Parking</h3>
        <p>The parking lot is shared between tenant staff and visitors. Tenant staff should generally park in the spaces furthest north, leaving spaces closest to the building entrance available for visitors. There is additional free street parking available along the surrounding streets.</p>
      `
    },

    {
      id: "additional-policies",
      title: "Additional Policies",
      html: `
        <h3 id="use-of-the-building-and-publicity">Use of the Building and Publicity</h3>
        <p>Tenants' use of ACWI must comply with all applicable laws, ordinances, and governmental regulations. Do not engage in activity that is dangerous to persons or property, or that could impair the reputation or value of the building.</p>
        <p>The Building Management Team reserves the right to restrict any use of the ACWI name or the building's name in publicity that could reflect negatively on the facility or its tenants.</p>

        <h3 id="policy-exception-requests">Policy Exception Requests</h3>
        <p>Any tenant wishing to request a temporary exception or change to the policies in this handbook must submit a written request — signed by the tenant's chief executive — to the ACWI Executive Leadership Team and Board of Directors. Requests must be submitted at least 30 days before the desired effective date and must explain how the exception would better serve the joint missions of the tenant and ACWI.</p>
      `
    }
  ],

  /* ---------------------------------------------------------------------------
     GLOSSARY
     term       : display name (also matched in body text, case-insensitive)
     definition : HTML string
     aliases    : optional extra spellings to auto-link (plurals handled auto.)
     see        : optional in-page anchor (section or subsection id) -> "Read more"
     --------------------------------------------------------------------------- */
  glossary: [
    { term: "1st Floor Desk", definition: "A reception-style desk in the Main Corridor on the first floor (Corridor 100), staffed by ACT. Supports wayfinding and visitor assistance after check-in at the Front Desk." },
    { term: "2nd Floor Desk", definition: "A reception-style desk in the Main Corridor on the second floor (Corridor 200), staffed by WHA. Supports wayfinding and visitor assistance after check-in at the Front Desk." },
    { term: "After-Hours Access", definition: "Any use of the building outside of Regular Hours of Operation, which requires advance notice and follows distinct protocols.", see: "after-hours-access" },
    { term: "Building ID", definition: "A printed ID card issued to ACWI employees and tenant staff that must be displayed at all times when moving about the building." },
    { term: "Building Management Team", definition: "ACWI staff responsible for the coordination of resources, daily operations, and the overall condition of the building. Reachable at management@acwichi.org or 773-466-2294.", see: "building-management" },
    { term: "Building Master Key System", definition: "The keying infrastructure that allows the Building Management Team access to any space in the building in case of emergency." },
    { term: "Designated Emergency Access Personnel", definition: "Tenant staff members authorized by tenant leadership to access the building outside of Regular Hours of Operation in case of emergency or special circumstances.", see: "designated-emergency-access-personnel" },
    { term: "Designated Emergency Contact", definition: "A single tenant staff member identified by tenant leadership as the point of contact for the Building Management Team in the event of a building emergency." },
    { term: "Flex Room", definition: "The multi-purpose room on the first floor in the Lobby (Room 107). Capacity: 24 seated, 48 standing. Requires a reservation at all times." },
    { term: "Guests", definition: "Visitors who are not program participants — community members, partners, corporate or philanthropic visitors, and others." },
    { term: "Key Fob", definition: "An electronic device issued to ACWI employees and tenant staff to access the building and designated areas." },
    { term: "Lobby", definition: "The public, triple-height space immediately inside the Main Entrance on the first floor. Provides access to the Plaza, BMO, the elevators, the Flex Room, and the Main Corridor." },
    { term: "Main Entrance", definition: "The primary point of entry and exit for all employees, staff, and visitors." },
    { term: "Medium Conference Room", definition: "A reservable conference room on the second floor Mezzanine (Room 205.3). Capacity: 10 people. Equipped with display monitor and camera for hybrid facilitation." },
    { term: "Mezzanine", definition: "The public space on the second floor within the triple-height Lobby. Provides access to the Roof Terrace, conference rooms, elevators, and the Main Corridor on the second floor." },
    { term: "Plaza", definition: "The outdoor public space at the front of the building on the first floor, accessible from the Lobby and the parking lot." },
    { term: "Program Participants", definition: "Visitors who are receiving direct services from tenant staff." },
    { term: "Front Desk", definition: "The staffed desk in the Lobby immediately inside the Main Entrance. The central point for visitor check-in and front-of-house operations during Regular Hours of Operation." },
    { term: "Regular Hours of Operation", definition: "Monday through Friday, 8:00 AM – 5:00 PM, during which the building is open to the public and fully staffed.", see: "regular-hours-of-operation" },
    { term: "Roof Terrace", definition: "The outdoor public space on the second floor, accessible from the Mezzanine. Features a vegetated green roof with a walking area.", see: "roof-terrace" },
    { term: "Small Conference Room", definition: "One of two reservable conference rooms on the second floor Mezzanine (Rooms 205.1 and 205.2). Capacity: 5 people each. Equipped with display monitor and camera for hybrid facilitation." },
    { term: "Space Use Guidelines", definition: "Standards for appropriate and acceptable behavior expected of all persons using ACWI spaces.", see: "space-use-guidelines" },
    { term: "Tenant Lounge", definition: "The staff break room designated for ACWI employees and tenant staff, accessible by key fob only.", see: "tenant-lounge" },
    { term: "Tenant Portal", definition: "The online platform used by tenant staff to pre-register visitors, submit service requests, and make room reservations." },
    { term: "Vestibule", definition: "The enclosed entry space between the exterior and interior doors at the Main Entrance (Vestibule 106) and the rear entrance (Vestibule 101)." },
    { term: "Visitor Badge", definition: "A printed sticker issued to visitors following check-in at the Front Desk, indicating their access level." },
    { term: "Visitors", definition: "Anyone who is not an ACWI employee or tenant staff member. Includes guests and program participants." }
  ]
};
