import './App.css'
import Profile from './Components/Profile/Profile'
import Statistics from './Components/Statistics/Statistics'
import Friends from './Components/Friends/Friends'
import TransactionHistory from './Components/TransactionHistory/TransactionHistory'

import user from './user.json'
import data from './data.json'
import friends from './friends.json'
import transactions from './transactions.json'


function App() {

  return (
    <>
          {/* <Recipe data={recipies}/> */}

    <Profile
      username={user.username}
      tag={user.tag}
      location={user.location}
      avatar={user.avatar}
      stats={user.stats}
    />



    <Statistics
        title="Upload stats"
        stats={data}
    />

          <Friends friends={friends} />
          <TransactionHistory items={transactions} />
    </>
  )
}

export default App
