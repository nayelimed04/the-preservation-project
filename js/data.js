/*
==================================================

THE PRESERVATION PROJECT
Case File: KN-365

data.js

==================================================
*/

const GAME_DATA = {

    project: {

        title: "The Preservation Project",

        protocol: "Memory Archive Protocol",

        caseFile: "KN-365"

    },

    player: {

        currentMission: "breakfast",

        archiveIntegrity: 0,

        inventory: []

    },

    status: {

        system: "CORRUPTED",

        knownSubjects: 0

    },

    missions: [

        {
            id: "breakfast",

            type: "objective",

            title: "Breakfast Briefing",

            message:
          `Good morning.

            Before the archive can be restored, breakfast must be completed.

            Take your time.

            When you are completely finished, press the button below.`,
            
                button: "Breakfast Complete →",

                next: "plate_clue"
        },

        {
            id: "plate_clue",

            type: "archive",

            title: "Archive Updated",
            
            integrity: 7,
            
            message:
        `Congratulations.
        Breakfast protocol completed. 
        
        An archive fragment has been released. 
        Recover the clue by inspecting the back of your plate. 

        Return when you are ready.`,

            button: "Continue →",

            next: "archive_key"
        },
      
        {
            id: "archive_key",

            type: "objective",

            title: "Archive Key",

            message:
               `Excellent.
                The recovered key grants access to a protected archive.

                Meanwhile, there is something in this house that helps keep clothes clean...

                For reasons the archive cannot explain...

                it also has a name.`,
            button: "Key Retrieved →",

            next: "charlotte"
        },

        {
            id: "charlotte",

            type: "objective",

            title: "Memory Recovery",

            message:
                `Good.
                A protected archive has been opened.

                Inside, you will find several preserved memory fragments.

                Recover each one.

                Assign a single meaningful word or short phrase to every memory before continuing.`,
                
            button: "Memories recovered →",

            next: "archive_updated_2"
        },
        {
            id: "archive_updated_2",

            type: "archive",

            title: "Archive Updated",

            integrity: 13,

            message:
                `New memories have been preserved.

                Archive Integrity increased.

                Continue the protocol.`,

            button: "Continue →",

            next: "writing_materials"
        },
        {
            id: "writing_materials",

            type: "objective",

            title: "Writing Protocol",

            message:
                `Every preserved memory requires the proper medium.

                The archive has detected the required writing materials.

                Search where we keep our clothes.

                The place resembles wood.`,

            button: "Writing Materials Found →",

            next: "letter_1_year"
        },
        {
            id: "letter_1_year",

            type: "objective",

            title: "MEMORY TO PRESERVE 001",

            message:
                `Some memories deserve more than photographs.

                Preserve this memory in writing.

                This document will remain sealed until the end of this day.

                Write honestly.

                The archive will preserve every word.`,

            
            button: "Memory Preserved →",

            next: "archive_updated_3"
        },
        {
            id: "archive_updated_3",

            type: "archive",

            title: "Archive Updated",

            integrity: 25,

            message:
                `Future memory successfully preserved.

                Continue the protocol.`,

            button: "Continue →",

            next: "cat_boots"
        },

        {
            id: "cat_boots",

            type: "objective",

            title: "Heavy Duty Archive",

            message:
                `Another protected archive has been located.

                This one was preserved inside "equipment built for difficult terrain".

                A.R.I.A. has identified the manufacturer as "CAT".

                No biological cats have been detected.

                This is considered... reassuring.`,

            button: "Memories Recovered →",

            next: "archive_updated_4"
        },
        {
            id: "archive_updated_4",

            type: "archive",

            title: "Archive Updated",

            integrity: 38,

            message:
                `Additional memories preserved.

                Proceed to the next objective.`,

            button: "Continue →",

            next: "toaster"
        },
        {
            id: "toaster",

            type: "objective",

            title: "Domestic Archive",

            message:
                `A domestic archive has been detected.

                Analysis suggests this location is frequently associated with food preparation.

                Archive contents are considerably less edible than expected.

                Recover every preserved memory fragment.`,

            button: "Memories Recovered  →",

            next: "archive_updated_5"
        },
        {
            id: "archive_updated_5",

            type: "archive",

            title: "Archive Updated",

            integrity: 51,

            message:
                `Additional memories preserved.

                Now get ready for the next phase, but first you have to find one more objective.`,
            button: "Continue →",

            next: "field_deployment"
        },
        {
            id: "field_deployment",

            type: "objective",

            title: "Field Deployment",

            message:
                `The Home Archive has been successfully restored.

                Remaining memory fragments cannot be recovered indoors.

                Prepare yourself.

                The next field operation is ready to begin.`,

            button: "Begin Field Operation →",

            next: "navigation_data"
        },
        {
            id: "navigation_data",

            type: "objective",

            title: "Navigation Data",

            message:
                `Every field operation requires navigation data.

                A destination has already been selected.

                The required distance can be found on the bicycle.

                Locate the destination.

                Return once the information has been identified.`,

            button: "Destination Identified →",

            next: "field_archive_initialized"
        },
        {
            id: "field_archive_initialized",

            type: "archive",

            title: "Field Archive Initialized",

            integrity: 54,

            message:
                `Navigation data verified.

                Field Archive initialized.

                The mission may now begin.`,

            button: "Let's Go →",

            next: "act2_intro"
        },
        {
            id: "act2_intro",

            type: "archive",

            title: "Field Archive",

            integrity: 56,

            message:
                `Operation mode updated.

                Indoor recovery completed.

                Field exploration is now active.

                Awaiting your arrival.`,

            button: "Continue →",

            next: "villa_rica"
        },
        {
            id: "villa_rica",

            type: "objective",

            title: "First Destination",

            message:
                `Navigation data confirmed.

                Proceed to the selected destination.

                Once you arrive, enjoy the experience.

                Do not rush.

                Return when you finish your sweet potato.`,

            button: "Destination Reached →",

            next: "memory_002"
        },
        {
            id: "memory_002",

            type: "objective",

            title: "MEMORY TO PRESERVE 002",

            message:
                `A new memory has just been created.

                Not every memory is meant
                to be opened immediately.

                Prepare a message
                for yourselves,
                five years from now.

                The archive will preserve it
                until the designated date.`,

            button: "Memory Preserved →",

            next: "archive_updated_6"
        },
        {
            id: "archive_updated_6",

            type: "archive",

            title: "Archive Updated",

            integrity: 65,

            message:
                `A new memory has been preserved.

                The Field Archive continues to expand.

                Proceed to the next objective.`,

            button: "Continue →",

            next: "pool_archive"
        },
        {
            id: "pool_archive",

            type: "objective",

            title: "Recreation Archive",

            message:
                `A new exploration point has been reached.

                No recovery is required.
                Take your time.

                Some memories are more valuable
                when they are simply lived.

                Return to the archive
                when you are ready.`,

            button: "Ready to Continue →",

            next: "memory_003"
        },
        {
            id: "memory_003",

            type: "objective",

            title: "MEMORY TO PRESERVE 003",

            message:
                `A memory can also be created
                for someone you have not met.

                Prepare a message
                for a future member
                of your family.

                The archive will keep it sealed
                until the proper time.`,

            button: "Memory Preserved →",

            next: "archive_updated_7"
        },
        {
            id: "archive_updated_7",

            type: "archive",

            title: "Archive Updated",

            integrity: 82,

            message:
                `Another memory has been preserved.

                Field exploration is nearly complete.

                Proceed to the final objective.`,

            button: "Continue →",

            next: "journey_home"
        },
        {
            id: "journey_home",

            type: "objective",

            title: "Journey Home",

            message:
                `Today's field exploration
                has concluded.

                Return home safely.

                Take off your shoes.

                Get comfortable.

                Then return to the archive.

                One final task awaits.`,

            button: "I'm home →",

            next: "final_directive"
        },
        {
            id: "final_directive",

            type: "archive",

            title: "Final Directive",

            integrity: 89,

            message:
                `One final archive remains unsealed.

                Before the protocol can continue...

                Request the final clue
                from your mission partner.

                Human assistance is required.`,

            button: "Final Clue Received →",

            next: "archive_located"
        },
        {
            id: "archive_located",

            type: "archive",

            title: "Archive Located",

            integrity: 92,

            message:
                `Excellent.

                The archive has been located.

                Use the recovered key
                one final time.`,
        
            button: "Archive Opened →",

            next: "archive_sealed"
        },
        {
            id: "archive_sealed",

            type: "archive",

            title: "Archive Sealed",

            integrity: 95,

            message:
                `Excellent. Place every recovered artifact inside the archive.

                When everything has been stored...
                Seal the archive.

                This Preservation Project
                is almost complete.`,

            button: "Archive Sealed →",

            next: "archive_restored"
        },
        {
            id: "archive_restored",

            type: "ending",

            title: "THE PRESERVATION PROJECT",

            caseFile: "KN-365",

            status: "PRESERVED",

            subject: "Keith",

            partner: "Naye",

            integrity: "100%",

            button: "End Protocol ✓",

            next: "closing"
        },
        {
            id: "closing",
            
            type: "closing"
        }

        ]

    };

