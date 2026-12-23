// assignment 2
const path = require('path');
/// example 1

console.log({ File: __filename, Dir: __dirname });
// example 2 
const filePath = path.resolve("home/user/files/report.pdf");
const fileName = path.basename(filePath);
console.log(fileName);
// example 3
// join function
const folderPath = path.format({
    dir: "folder",
    name: "app",
    ext: ".js",
});

console.log(folderPath);
// example 4 
const readmeFilePath = path.resolve("home/user/project/docs/readme.md")
const ext = path.extname(readmeFilePath);
console.log(ext);
// example 5 
const mainPath = path.resolve("home/app/main.js")
const parsing = path.parse(mainPath);
console.log(parsing);
// example 6
const fileTxtPath = path.resolve("home/user/file.txt")
console.log(path.isAbsolute(fileTxtPath));
// example 7
// join method 
const appPath = path.join("src", "components", "App.js");
console.log(appPath);
// example 8 
const indexPath = path.resolve('home/user/project/src/index.js');
console.log(indexPath);
// example 9 
const folderRelativePath = path.join("/folder1", "folder2/file.txt");
console.log(folderRelativePath);
// example 10
/*const fs = require('fs');
const filetextPath = path.resolve('home/user/file.txt');
// deletes a file asynchronously by using fs.rm
function deleteFile() {
    fs.rm(filetextPath, (error) => {
        if (error) {
            console.log(error.message ?? error);
        } else {
            console.log("The file.txt is deleted. ");
        }
    });
}
// deletes a file asynchronously by using fs.promise
const fsPromise = require('fs/promises');
async function deleteFilePromise() {
    try {
        await fsPromise.rm(filetextPath);
        console.log("The file.txt is deleted.");
    } catch (error) {
        console.log(error.message ?? error);
    }

}
deleteFilePromise();
// deleteFile();
*/

// example 11
// creates a folder synchronously
/*const fs = require('fs');
const dirPath = path.resolve("home/user/folder");

function createFolder() {

    try {

        fs.mkdirSync(dirPath, {
            recursive: true
        });
        console.log('Success');

    } catch (error) {
        console.log(error.message ?? error);
    }
}

createFolder();*/
// example 12
/*const { EventEmitter } = require('events');
// Creates an event emitter instance that allows us to manage events.

const event = new EventEmitter();
// create a listiener for start event to execute it,s callback once start event emitted
event.on('start', () => {
    console.log("Welcome event triggered! ")
});
//  emit() triggers the event and executes its registered listeners.
event.emit('start',);
*/
// example 13
/*const { EventEmitter } = require('events');

const event = new EventEmitter();
event.on('login', ({ name }) => {
    console.log("User logged in: " + name);
});
event.emit('login', { name: "Ahmed" });*/

// example 14
/*const fs = require('fs');
///  get the absolute path of that notes.txt
const notesPath = path.resolve("home/notes.txt")
/// Read a file synchronously and log its contents.
function readFile() {
    const data = fs.readFileSync(notesPath, { encoding: "utf8" });
    console.log(data);
}
readFile();*/
// example 15

// Write asynchronously to a file by using fs
/*const fs = require('fs');
const asyncPath = path.resolve("home/async.txt");
function writeAsync() {
    fs.writeFile(asyncPath, 'Async save', { flag: 'w' }, (error) => {
        if (error) console.log(error.message ?? error);


    });
}
writeAsync();*/
// Write asynchronously to a file by using fs promises
/*
const fs = require('fs/promises');
const asyncPath = path.resolve("home/async.txt");
async function writeIntoFile() {
    try {
        await fs.writeFile(asyncPath, 'Async save', { flag: 'w' });
    } catch (error) {
        console.log(error.message ?? error);
    }



}
writeIntoFile();
*/
// example 16
// Check if a file exists.
/*
const fs = require('fs');
const notePath = path.resolve("home/notes.txt");
console.log(fs.existsSync(notePath));*/
// example 17
const os = require('os');

function getSystemInfo() {

    // Get the operating system platform
    const platform = os.platform();

    // Get the CPU architecture
    const arch = os.arch();

    // Return both values inside an object.
    return {
        Platform: platform,
        Arch: arch
    };
}

console.log(getSystemInfo());

// example 18
// Import fs module to create readable stream
/*const fs = require('fs');

const bigtxt = path.resolve('home/big.txt');
// we use read stream to read the file piece by piece and we determine that recieved chuncks strings instead of buffer by using encoding and high water mark to determine the size of recieved chuncks
const readStream = fs.createReadStream(bigtxt, { 'encoding': "utf-8", highWaterMark: 10 });
/// the data event fires when you receive each chunk from readable stream 
readStream.on('data', (chunk) => {
    // display each received chunk into an object in terminal 
    console.log({ message: chunk });
    // console.log(chunk);
});*/

// example 19
// first we need to import fs module to create readable and writable stream
// second we need to get the 2 absolute path for read and write files
// third create readable and writable stream to read data from file in small chunks by using readable stream and write that data into another file by using writable stream

/*const fs = require('fs');
const sourcePath = path.resolve('home/source.txt');
const destPath = path.resolve('home/dest.txt');
const readStream = fs.createReadStream(sourcePath, { encoding: "utf8" },);
const writeStream = fs.createWriteStream(destPath, { flag: 'w' });

readStream.on('data', (chunck) => {
    writeStream.write(chunck);
});*/

// example 20
// import fs to create readable stream and writable stream
/*const fs = require('fs');
// import the zlib module to use createGzip() method which creates a Gzip stream to compress file data
const zlib = require('zlib');
// get absolute paths of the source and destination 
const sourcePath = path.resolve('home/data.txt');
const destinationPath = path.resolve('home/data.txt.gz');

// create a readable stream to read data from source file
const readStream = fs.createReadStream(sourcePath);

// create a Gzip stream to compress file data
const gzip = zlib.createGzip();

// create a writable stream to write compressed data
const writeStream = fs.createWriteStream(destinationPath);

// create a pipeline
// first to read the data from source file
// second to compress the content of source file
// third to write the compressed data into the destination file
readStream
    .pipe(gzip)
    .pipe(writeStream);

// 'finish' event fires once writing compressed data is complete.
writeStream.on('finish', () => {
    console.log('File compressed successfully!');
});

// Handle errors that may occur during reading
readStream.on('error', (error) => {
    console.log('Reading error:', error.message);
});
// Handle errors that may occur during compression
gzip.on('error', (error) => {
    console.log('Compression error:', error.message);
});

// Handle errors that may occur during writing
writeStream.on('error', (error) => {
    console.log('Writing error:', error.message);
});*/

///  >>>>>>>>>>>>>>>>>>>>>>>>>   Part 2    <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

const http = require('http');
const fs = require('fs');
const usersPath = path.resolve("home/user/project/users.json");
//const readStream = fs.createReadStream(usersPath, { encoding: "utf-8" });
// const writeStream = fs.createWriteStream(usersPath);
const port = 3000;
/// create a server by using http module to handle the incoming requests and responses
const server = http.createServer(async (req, res) => {
    const { url, method } = req;
    if (url == '/user' && method == 'GET') {
        // get All Users
        await getAllUsers(res);

        // get user by id 
    } else if (url.startsWith('/user/') && method == 'GET') {

        await getUserById(res, url);

    }
    else if (url == '/user' && method == 'POST') {
        // add a new user 
        await addUser(req, res);
    } else if (url.startsWith('/user/') && method == 'DELETE') {
        /// delete an specific user by  using user Id  from users array
        await deleteUser(res, url);


    }
    /*else if (url.startsWith('/user/') && method === 'PATCH') {

        try {
            // Extract the user ID from the URL.
            // Example: /user/3 -> id = 3
            const id = Number(url.split('/')[2]);

            // Get the updated data sent in the request body.
            const requestBody = await getRequestBody(req);

            // Get all users from the JSON file.
            const users = await getUsers();

            // Find the user whose ID matches the provided ID.
            const user = users.find((user) => user.id === id);

            // Check whether the user exists.
            if (!user) {
                res.writeHead(404, {
                    'Content-Type': 'application/json'
                });

                return res.end(JSON.stringify({
                    message: 'User not found.'
                }));
            }

            // Update only the provided user properties.
            // Existing properties that are not included in the request body remain unchanged.
            const { name, age, email } = requestBody;

            if (name !== undefined) user.name = name;
            if (age !== undefined) user.age = age;
            if (email !== undefined) user.email = email;

            // Save the updated users array back into the JSON file.
            await saveUsers(users);

            // Return the updated user.
            res.writeHead(200, {
                'Content-Type': 'application/json'
            });

            res.end(JSON.stringify({
                message: 'User updated successfully.',
                user: user
            }));

        } catch (error) {

            // Handle invalid JSON format in the request body or users file.
            if (error instanceof SyntaxError) {
                res.writeHead(400, {
                    'Content-Type': 'application/json'
                });

                return res.end(JSON.stringify({
                    message: 'Invalid JSON format.'
                }));
            }

            // Handle unexpected server errors.
            res.writeHead(500, {
                'Content-Type': 'application/json'
            });

            res.end(JSON.stringify({
                message: error.message
            }));
        }
    }*/

    else if (url.startsWith('/user/') && method === 'PATCH') {
        await updateUser(req, res, url);
    }

    else {
        res.writeHead(404, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: "Route not found" }));
    }

});
server.listen(port, 'localHost', () => {
    console.log("Successfuly running on port" + port);
});

// read all users from the JSON file
function readUsersFromFile() {
    let data = '';

    return new Promise((resolve, reject) => {
        const readStream = fs.createReadStream(usersPath, {
            encoding: "utf-8"
        });

        readStream.on('data', (chunk) => {
            data += chunk;
        });

        readStream.on('end', () => {
            try {
                if (!data.trim()) {
                    resolve([]);
                } else {
                    const users = JSON.parse(data);
                    resolve(users);
                }
            } catch (error) {
                reject(error);
            }
        });

        readStream.on('error', (error) => {
            reject(error);
        });
    });
}
// update an existing user.
async function updateUser(req, res, url) {
    try {
        // Extract the user ID from the URL
        const id = Number(url.split('/')[2]);

        // Get the updated data sent in the request body.
        const requestBody = await parseRequestBody(req);

        // Get all users from the JSON file.
        const users = await readUsersFromFile();

        // Find the user whose ID matches the provided ID.
        const user = users.find((user) => user.id === id);

        // Check whether the user exists.
        if (!user) {
            res.writeHead(404, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify({
                message: 'User not found.'
            }));
        }

        // Define the properties that are allowed to be updated.
        const allowedFields = ['name', 'age', 'email'];

        // Get the properties provided in the request body.
        const requestedFields = Object.keys(requestBody);

        // Check whether the request contains invalid properties.
        const invalidFields = requestedFields.filter(
            (field) => !allowedFields.includes(field)
        );

        if (invalidFields.length > 0) {
            res.writeHead(400, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify({
                message: `Invalid fields: ${invalidFields.join(', ')}`
            }));
        }

        // Check whether at least one property was provided.
        if (requestedFields.length === 0) {
            res.writeHead(400, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify({
                message: 'Please provide at least one field to update.'
            }));
        }

        // Get only the properties whose values are different 
        // from the existing user data.
        const fieldsToUpdate = requestedFields.filter(
            (field) => requestBody[field] !== user[field]
        );

        // Check whether any actual changes were detected.
        if (fieldsToUpdate.length === 0) {
            res.writeHead(400, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify({
                message: 'No changes detected. Please provide new values.'
            }));
        }

        // Update only the properties that have new values.
        fieldsToUpdate.forEach((field) => {
            user[field] = requestBody[field];
        });

        // Save the updated users array back into the JSON file.
        await saveUsersToFile(users);

        // Generate a success message for each updated property.
        const message = fieldsToUpdate
            .map((field) => `User ${field} updated successfully.`)
            .join(' ');

        // Return the success message.
        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify({
            message: message,
            // user: user
        }));

    } catch (error) {

        // Handle invalid JSON format.
        if (error instanceof SyntaxError) {
            res.writeHead(400, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify({
                message: 'Invalid JSON format.'
            }));
        }

        // Handle unexpected server errors.
        res.writeHead(500, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify({
            message: error.message
        }));
    }
}
//  get all users
async function getAllUsers(res) {
    try {
        const users = await readUsersFromFile();

        console.log(users);

        res.writeHead(200, {
            "content-type": "application/json"
        });

        res.end(JSON.stringify(users));

    } catch (error) {
        if (error instanceof SyntaxError) {
            res.writeHead(400, {
                "content-type": "application/json"
            });

            res.end(JSON.stringify({
                message: "Invalid JSON format"
            }));

        } else {
            res.writeHead(500, {
                "content-type": "application/json"
            });

            res.end(JSON.stringify({
                message: error.message
            }));
        }
    }
}
//  Add a New User
async function addUser(req, res) {
    try {
        const requestBody = await parseRequestBody(req);
        const { name, age, email } = requestBody;

        // Validate required fields.
        if (!name || age === undefined || !email) {
            res.writeHead(400, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify({
                message: 'All fields are required.'
            }));
        }

        // Read all existing users from the JSON file.
        const users = await readUsersFromFile();

        // Check if another user already has the same email.
        const isUserExist = users.find((user) => user.email === email);

        if (isUserExist) {
            res.writeHead(400, {
                "content-type": "application/json"
            });

            return res.end(JSON.stringify({
                message: "Email already exists."
            }));
        }

        // Generate a unique ID for the new user.
        const id = users.length > 0
            ? Math.max(...users.map((user) => user.id)) + 1
            : 1;

        // Add the new user to the users array.
        users.push({
            id: id,
            name: name,
            age: age,
            email: email
        });

        // Save the updated users array into the JSON file.
        await saveUsersToFile(users);

        res.writeHead(201, {
            "content-type": "application/json"
        });

        res.end(JSON.stringify({
            message: "User Added Successfully"
        }));

    } catch (error) {
        if (error instanceof SyntaxError) {
            res.writeHead(400, {
                "content-type": "application/json"
            });

            return res.end(JSON.stringify({
                message: "Invalid JSON Format"
            }));
        }

        res.writeHead(500, {
            "content-type": "application/json"
        });

        res.end(JSON.stringify({
            message: error.message
        }));
    }
}
// delete an existing user.
async function deleteUser(res, url) {
    try {
        // Extract the user ID from the URL.
        // Example: /user/3 -> id = 3
        const id = Number(url.split('/')[2]);

        // Validate the user ID.
        if (!Number.isInteger(id) || id <= 0) {
            res.writeHead(400, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify({
                message: 'Invalid user ID.'
            }));
        }

        // Get all users from the JSON file.
        const users = await readUsersFromFile();

        // Find the index of the user whose ID matches the provided ID.
        const userIndex = users.findIndex((user) => user.id === id);

        // Check whether the user exists.
        if (userIndex === -1) {
            res.writeHead(404, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify({
                message: 'User ID not found.'
            }));
        }

        // Remove the user from the users array.
        users.splice(userIndex, 1);

        // Save the updated users array back into the JSON file.
        await saveUsersToFile(users);

        // Send a successful response.
        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify({
            message: 'User Deleted Successfully.'
        }));

    } catch (error) {

        // Handle invalid JSON format in the users file.
        if (error instanceof SyntaxError) {
            res.writeHead(400, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify({
                message: 'Invalid JSON format.'
            }));
        }

        // Handle unexpected server errors.
        res.writeHead(500, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify({
            message: error.message
        }));
    }
}
// Read and parse the incoming request body.
function parseRequestBody(req) {
    let data = '';

    return new Promise((resolve, reject) => {

        // Collect incoming data chunks.
        req.on('data', (chunk) => {
            data += chunk;
        });

        // Parse the complete request body after receiving all chunks.
        req.on('end', () => {
            try {
                const requestBody = JSON.parse(data);
                resolve(requestBody);
            } catch (error) {
                reject(error);
            }
        });

        // Handle request stream errors.
        req.on('error', (error) => {
            reject(error);
        });
    });
}
// save the users array into the JSON file.
function saveUsersToFile(users) {

    // convert the users array into a JSON string.
    const savedUsers = JSON.stringify(users);

    return new Promise((resolve, reject) => {

        // create a Writable Stream to write data into users.json.
        const writeStream = fs.createWriteStream(usersPath);

        // resolve the Promise when all data has been written.
        writeStream.on('finish', () => {
            resolve();
        });

        // handle errors while writing to the file.
        writeStream.on('error', (error) => {
            reject(error);
        });

        writeStream.end(savedUsers);
    });
}
// get a specific user from users array by ID.
async function getUserById(res, url) {
    try {

        const id = Number(url.split('/')[2]);

        // validate the user ID.
        if (!Number.isInteger(id) || id <= 0) {
            res.writeHead(400, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify({
                message: 'Invalid user ID.'
            }));
        }

        // get all users from json file 
        const users = await readUsersFromFile();

        // find the user that it,s id matches the extracted id from url 
        const user = users.find((user) => user.id === id);

        // check user exists or not.
        if (!user) {
            res.writeHead(404, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify({
                message: 'User not found.'
            }));
        }

        // return the requested user's data
        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify(user));

    } catch (error) {

        // handle invalid JSON format in users file
        if (error instanceof SyntaxError) {
            res.writeHead(400, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify({
                message: 'Invalid JSON format.'
            }));
        }

        // handle unexpected server errors.
        res.writeHead(500, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify({
            message: error.message
        }));
    }
}

















