Flexible Box / Flexbox - A CSS layout mode that provides an efficient way to layout elements in a container so the elements behave predictably when the container is resized or viewed on different screen sizes.

Flex Container - an element that has the CSS property of display set to flex
    .items {
        display: flex; 
    }


    Flex item - is a child element of a flex container that is positioned and sized according to varuious CSS flexbox properties.

    # Flex Container Properties

    flex-direction - property that defines the direction of flex items within the container using values: row, row-reverse, column, column-reverse

    gap - property that defines space between flex items
    Ex:  gap:  10px

    justify-content - property that justifies the flex items within the container using values: flex-start, flex-end, centerm space-between, space-around, space-evenly

    flex-wrap - property determines if or how flex items wrap onto multiple rows when the container is not wide enough to hold all items, using values: 

    # Flex Item Properties

    flex-basis - property that sets the initial length of a flex item. 

    flex-grow - property that sets a proportion that determiens how much of the available container space shold be assigned to the item. the default is zero, meaning the size shpould be based on the items.,

    flex-shrink - property sets a proportion that determines the items minumum size, The default is 1m meanign the size should shrink at the same raste as other items when the container width shrinks, A value of 0 means the item should not change sizes when the container width shrinks 

    # The flex property
    the shorthand property flex specificity