import react from 'react'

export default function Navbar(){
    return(<>
        <div className=' p-3 bg-amber-100 h-full w-1/4 flex flex-col justify-center place-items-center '> 
            <User/>
            <UserDomain/>
            <List/>
        </div>
        <div className=''>
        </div>
        </>)
}

function User(){
    return (
    <div className='p-1 m-1 text-4xl font-extrabold' >
        Abum
    </div>)
}

function UserDomain(){
    return (
    <div className='p-1 m-1 w-5/6 h-6 border border-blue-600 rounded-full flex justify-between place-items-center' >
        <div>Logo</div>
        <div>amazon.com</div>
        <div>"*"</div>
    </div>)
}



const data = [
  {
    id: 1,
    task: "Task1",
  },
  {
    id: 2,
    task: "Task2",
  },
  {
    id: 3,
    task: "Task3",
  },
  {
    id: 4,
    task: "Task4",
  },
];

const list = [
  {
    id: 1,
    logo: "logo1",
    category: "category1",
    furthurLinks: data,
  },
  {
    id: 2,
    logo: "logo2",
    category: "category2",
    furthurLinks: data,
  },
  {
    id: 3,
    logo: "logo3",
    category: "category3",
    furthurLinks: null,
  },
];

function List() {
  const ShowData = () => {
    console.log("ShowData Clicked");
  };

  return (
    <ul className="p-1 m-1 flex flex-col place-self-start justify-start bg-green-500">
      {list.map((lst) => (
        <li key={lst.id} id={`${lst.id}`} className="flex flex-col">
            <div className='flex flex-row gap-2'>
                <p>{lst.logo}</p>
                <p>{lst.category}</p>
            </div>
          {lst.furthurLinks && (
            <ul onClick={ShowData}>
              {lst.furthurLinks.map((d) => (
                <li key={d.id} id={`${d.id}`} className="pl-4 border border-l-2 border-slate flex flex-row ">
                  {d.task}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
