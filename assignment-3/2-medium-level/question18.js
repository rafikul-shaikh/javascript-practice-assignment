// Q.18) Use async-await with optional chaining to safely access user.profile.email.

async function getUserEmail() {
    const user = {
        name: "Rafikul",
        profile: {
            email: "rafikul@gmail.com"
        }
    };

    const email = user?.profile?.email;

    return email;
}

async function main() {
    const result = await getUserEmail();

    console.log("Rafikul's Email:", result);
}

main();